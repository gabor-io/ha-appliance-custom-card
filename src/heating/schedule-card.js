import {
  CARD_VERSION,
  SCHEDULE_CARD_NAME,
  SCHEDULE_EDITOR_NAME,
  SCHEDULE_ZONES,
  SEGMENT_TEMP_BOUNDS,
  SEGMENT_TYPES,
  TEMP_MAX,
  TEMP_MIN,
  TEMP_STEP,
  WEEKDAYS,
  ZONES,
} from './const.js';
import { fill, getLanguage, translator } from './i18n.js';
import {
  buildHouseModel,
  buildScheduleModel,
  buildSegmentsModel,
  buildSegmentTable,
  buildZoneTable,
  clockToMinutes,
  DAY_KEYS,
  formatSegmentLog,
  minutesToClock,
  personsOf,
  scheduleGroups,
  segmentSlug,
  serialiseSegment,
} from './model.js';
import { houseEntities, listRooms, stateObj, zoneTempEntity } from './entities.js';
import { STYLES } from './styles.js';
import { icon } from '../shared/icons.js';
import { escapeHtml, formatClock, formatDecimal } from '../shared/format.js';

export const SCHEDULE_DEFAULTS = {
  language: 'auto',
  compact: false,
  animate: true,
  show_timeline: true,
  show_zones: true,
};

const ZONE_BY_KEY = Object.fromEntries(ZONES.map((zone) => [zone.key, zone]));
const EMPTY_WEEK = Object.fromEntries(Object.values(DAY_KEYS).map((day) => [day, []]));

/** `"06:15"` -> `"06:15:00"`, which is what the schedule helper stores. */
const toStored = (value) => (String(value).length === 5 ? `${value}:00` : String(value));

/**
 * The weekly plan, drawn the way the Netatmo app draws it.
 *
 * The plan itself is a built-in Home Assistant **schedule helper**: inside a
 * band the house is in the comfort zone, outside it in the night zone. The
 * entity only publishes on/off and `next_event`, so the weekly blocks are
 * fetched over the websocket (`schedule/list`) and written back with
 * `schedule/update` - the same pair the helper's own editor uses.
 *
 * The setpoints are separate: one `input_number` per zone and room, in two
 * sets, one for heating and one for cooling.
 */
export class HeatingScheduleCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement(SCHEDULE_EDITOR_NAME);
  }

  static getStubConfig() {
    return { type: `custom:${SCHEDULE_CARD_NAME}`, rooms: [] };
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._sections = {};
    this._signatures = {};
    this._built = false;
    this._day = WEEKDAYS[(new Date().getDay() + 6) % 7];
    this._tab = null; // null = follow the active season
    this._copyOpen = false;
    this._blocksByEntity = {};
    this._idByEntity = {};
    this._group = 0;
    this._loading = false;
    this._error = null;
    /* the segment editor: which one is open (an id, '' for a new one) and
       its unsaved draft, kept out of hass so typing is never overwritten */
    this._segEdit = null;
    this._segBusy = false;
    this._segError = null;
  }

  setConfig(config) {
    this._config = { ...SCHEDULE_DEFAULTS, ...(config || {}) };
    this._signatures = {};
    this._blocksByEntity = {};
    this._idByEntity = {};
    this._group = 0;
    if (this._hass) this._render();
  }

  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    /* the weekly blocks are not in the state machine, so they are fetched
       once and then only when one of the helpers says something changed */
    const groups = this._config ? scheduleGroups(this._config) : [];
    const stale = groups.some(
      (group) =>
        !this._blocksByEntity[group.entity] ||
        previous?.states?.[group.entity] !== hass?.states?.[group.entity],
    );
    if (stale) this._loadBlocks();
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 9;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 8, rows: 'auto' };
  }

  get _groups() {
    return scheduleGroups(this._config);
  }

  get _entity() {
    const groups = this._groups;
    return (groups[this._group] || groups[0])?.entity;
  }

  get _season() {
    if (this._tab) return this._tab;
    return this._houseSeason === 'hutes' ? 'hutes' : 'futes';
  }

  /* ------------------------------ websocket --------------------------- */

  /**
   * Finds the helper's storage id for the configured entity.
   *
   * The id is the entity's unique id, which the state machine does not
   * carry, so it is read from the entity registry; a single-item list or an
   * explicit `schedule_id` in the config are the fallbacks.
   */
  async _resolveScheduleId(items, entityId) {
    if (this._config.schedule_id) return this._config.schedule_id;
    try {
      const entry = await this._hass.callWS({
        type: 'config/entity_registry/get',
        entity_id: entityId,
      });
      if (entry?.unique_id && items.some((item) => item.id === entry.unique_id)) {
        return entry.unique_id;
      }
    } catch (err) {
      /* a non-admin user may not read the registry - fall through */
    }
    if (items.length === 1) return items[0].id;
    const slug = entityId.split('.')[1];
    const byName = items.find(
      (item) => String(item.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '_') === slug,
    );
    return byName?.id || null;
  }

  async _loadBlocks() {
    if (this._loading || !this._hass?.callWS) return;
    const groups = scheduleGroups(this._config);
    if (!groups.some((group) => stateObj(this._hass, group.entity))) return;

    this._loading = true;
    try {
      /* one list call covers every helper, so two plans cost no more than
         one round trip */
      const items = await this._hass.callWS({ type: 'schedule/list' });
      const blocks = {};
      const ids = {};
      for (const group of groups) {
        if (!stateObj(this._hass, group.entity)) continue;
        const id = group.id || (await this._resolveScheduleId(items || [], group.entity));
        const item = (items || []).find((entry) => entry.id === id);
        ids[group.entity] = id;
        blocks[group.entity] = item
          ? Object.fromEntries(Object.values(DAY_KEYS).map((day) => [day, item[day] || []]))
          : { ...EMPTY_WEEK };
        if (item?.name) this._names = { ...this._names, [group.entity]: item.name };
      }
      this._blocksByEntity = blocks;
      this._idByEntity = ids;
      this._error = null;
    } catch (err) {
      this._error = String(err?.message || err);
    } finally {
      this._loading = false;
      this._signatures = {};
      this._render();
    }
  }

  /** Writes the whole week back; `schedule/update` replaces the item. */
  async _save(blocks) {
    const entity = this._entity;
    const id = this._idByEntity[entity];
    if (!id || !this._hass?.callWS) return;
    this._blocksByEntity = { ...this._blocksByEntity, [entity]: blocks };
    this._signatures = {};
    this._render();
    try {
      await this._hass.callWS({
        type: 'schedule/update',
        schedule_id: id,
        name: this._names?.[entity] || this._config.name || 'Fűtés',
        ...blocks,
      });
    } catch (err) {
      this._error = String(err?.message || err);
      this._loadBlocks();
    }
  }

  /* ------------------------------- render ----------------------------- */

  _build() {
    const style = document.createElement('style');
    style.textContent = STYLES;
    const card = document.createElement('ha-card');
    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    wrap.addEventListener('click', (ev) => this._onClick(ev));
    wrap.addEventListener('change', (ev) => this._onChange(ev));
    wrap.addEventListener('input', (ev) => this._onInput(ev));

    for (const name of ['header', 'tabs', 'days', 'timeline', 'slots', 'copy', 'zones']) {
      const node = document.createElement('div');
      node.dataset.section = name;
      this._sections[name] = node;
      wrap.appendChild(node);
    }
    card.appendChild(wrap);
    this.shadowRoot.replaceChildren(style, card);
    this._wrap = wrap;
    this._built = true;
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._built) this._build();

    const t = translator(getLanguage(this._config, this._hass));
    const house = buildHouseModel(this._hass, this._config);
    this._houseSeason = house.season.active;

    const groups = this._groups;
    const group = groups[this._group] || groups[0];
    const model = buildScheduleModel(
      this._hass,
      this._config,
      this._blocksByEntity[group.entity],
      group.entity,
    );
    /* the table shows the rooms that follow the plan on screen - the
       bathroom's own plan has nothing to say about the bedrooms */
    const rooms = group.rooms.length
      ? group.rooms
      : listRooms(this._config).filter((room) => !room.readonly);
    this._model = model;
    this._rooms = rooms;

    const classes = ['wrap', `accent-${this._season === 'hutes' ? 'cool' : 'gas'}`];
    if (this._config.compact) classes.push('compact');
    if (!this._config.animate) classes.push('no-animation');
    const className = classes.join(' ');
    if (this._wrap.className !== className) this._wrap.className = className;

    /* the house plan becomes the segment list once the house logic has
       segments; a room on a plan of its own (the bathroom) keeps its week */
    const segments = this._segmentsFor(group);
    this._segments = segments;
    if (segments) {
      this._section('header', this._segHeaderHtml(segments, t));
      this._section('tabs', `${this._plansHtml(groups, t)}${this._tabsHtml(t)}`);
      this._section('days', '');
      this._section('timeline', this._segStripHtml(segments, t));
      this._section('slots', this._segListHtml(segments, rooms, t));
      this._section('copy', '');
      this._section('zones', this._config.show_zones ? this._segTableHtml(segments, rooms, t) : '');
      return;
    }

    this._section('header', this._headerHtml(model, t));
    this._section('tabs', `${this._plansHtml(groups, t)}${this._tabsHtml(t)}`);
    this._section('days', model.ok ? this._daysHtml(t) : '');
    this._section('timeline', model.ok && this._config.show_timeline ? this._timelineHtml(model, t) : '');
    this._section('slots', model.ok ? this._bandsHtml(model, rooms, t) : this._emptyHtml(model, t));
    this._section('copy', this._copyHtml(t));
    this._section('zones', this._config.show_zones ? this._zonesHtml(model, rooms, t) : '');
  }

  /* ------------------------------ segments ---------------------------- */

  /** The segments model, but only for the plan the house rooms follow. */
  _segmentsFor(group) {
    if (this._config.segments === false) return null;
    const ids = houseEntities(this._config);
    const fallback = this._config.schedule_entity || ids.schedule;
    if (group.entity !== fallback || group.rooms.some((room) => room.scheduleEntity)) return null;
    const model = buildSegmentsModel(this._hass, this._config);
    return model.ok ? model : null;
  }

  _personNames(ids) {
    const persons = Object.fromEntries(personsOf(this._hass).map((person) => [person.id, person.name]));
    return ids.map((id) => persons[id] || id);
  }

  /** `"Gábor és Szandra"` - the list read the way it would be said. */
  _joinNames(names, t) {
    if (names.length < 2) return names.join('');
    return `${names.slice(0, -1).join(', ')} ${t('seg.and')} ${names[names.length - 1]}`;
  }

  /** One line on when the segment starts, in plain words. */
  _segRule(segment, t) {
    if (segment.tip === 'ido') {
      const base = fill(t('seg.rule_time'), { time: segment.ido || '–' });
      return segment.elo ? `${base} · ${t('seg.rule_preheat')}` : base;
    }
    const names = this._joinNames(this._personNames(segment.sz), t) || t('seg.nobody');
    const key = segment.tip === 'alszik' ? 'seg.rule_sleep' : 'seg.rule_wake';
    return `${fill(t(key), { names })} · ${fill(t('seg.rule_window'), {
      from: segment.tol || '–',
      to: segment.tart || '–',
    })}`;
  }

  _segHeaderHtml(segments, t) {
    const name = escapeHtml(this._config.name || t('schedule_card_name'));
    const active = segments.active;
    const pill = active
      ? `<div class="pill">${icon(active.tip === 'alszik' ? 'night' : 'calendar')}${escapeHtml(
          fill(t('ui.current_zone'), { zone: active.nev }),
        )}</div>`
      : '';
    const parts = [];
    if (active?.since) parts.push(fill(t('seg.since'), { time: formatClock(active.since, this._hass) }));
    if (segments.next) {
      parts.push(
        fill(t('seg.next_preheat'), {
          zone: segments.next.segment.nev,
          time: formatClock(segments.next.time, this._hass),
        }),
      );
    }
    const sub = parts.length ? `<div class="sub">${escapeHtml(parts.join(' · '))}</div>` : '';
    return `
      <div class="header">
        <div>
          <div class="title">${name}</div>
          ${sub}
        </div>
        <div class="spacer"></div>
        <div class="meta">${pill}</div>
      </div>`;
  }

  /** The segments in their order, as a ring: the last leads back to the first. */
  _segStripHtml(segments, t) {
    const chips = segments.list
      .map(
        (segment) => `<span class="seg-step${segment.id === segments.active?.id ? ' on' : ''}">
          <i class="zdot" style="background:${segment.colour}"></i>${escapeHtml(segment.nev)}</span>`,
      )
      .join(`<span class="seg-arrow">→</span>`);
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('seg.order_title'))}</div>
        <div class="seg-strip">${chips}<span class="seg-arrow">↺</span></div>
      </div>`;
  }

  _segListHtml(segments, rooms, t) {
    const rows = segments.list
      .map((segment, index) => {
        const active = segment.id === segments.active?.id;
        const editing = this._segEdit && this._segEdit.id === segment.id;
        return `
          <div class="slot seg-row${active ? ' active' : ''}" data-seg="${escapeHtml(segment.id)}">
            <i class="swatch" style="background:${segment.colour}"></i>
            <span class="zone seg-name">${escapeHtml(segment.nev)}</span>
            ${active ? `<span class="tag">${escapeHtml(t('seg.now'))}</span>` : ''}
            <div class="spacer"></div>
            <button class="step-btn" type="button" data-action="seg-up" ${index === 0 ? 'disabled' : ''}
              title="${escapeHtml(t('seg.move_up'))}">↑</button>
            <button class="step-btn" type="button" data-action="seg-down" ${index === segments.list.length - 1 ? 'disabled' : ''}
              title="${escapeHtml(t('seg.move_down'))}">↓</button>
            <button class="step-btn" type="button" data-action="seg-edit" aria-pressed="${Boolean(editing)}"
              title="${escapeHtml(t('seg.edit'))}">✎</button>
            <div class="temps">${escapeHtml(this._segRule(segment, t))}</div>
          </div>
          ${editing ? this._segEditHtml(segments, rooms, t) : ''}`;
      })
      .join('');

    const adding = this._segEdit && this._segEdit.id === '';
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('seg.list_title'))}</div>
        <div class="slots">${rows}</div>
        ${adding ? this._segEditHtml(segments, rooms, t) : ''}
        <div class="controls">
          ${adding ? '' : `<button class="chip" type="button" data-action="seg-new">${icon('clock')}<span>${escapeHtml(t('seg.add'))}</span></button>`}
        </div>
        <div class="muted">${escapeHtml(fill(t('seg.hint'), { names: segments.sleepFocus.join(', ') || '–' }))}</div>
      </div>`;
  }

  _segEditHtml(segments, rooms, t) {
    const edit = this._segEdit;
    const draft = edit.draft;
    const isNew = edit.id === '';
    const active = !isNew && edit.id === segments.active?.id;
    const types = SEGMENT_TYPES.map(
      (type) =>
        `<button class="chip" type="button" data-action="seg-type" data-value="${type}" aria-pressed="${draft.tip === type}">
          ${icon(type === 'ido' ? 'clock' : type === 'alszik' ? 'night' : 'heat')}<span>${escapeHtml(t(`seg.type_${type}`))}</span></button>`,
    ).join('');

    let rule = '';
    if (draft.tip === 'ido') {
      rule = `
        <label class="seg-field"><span>${escapeHtml(t('seg.field_time'))}</span>
          <input type="time" data-seg-field="ido" value="${escapeHtml(draft.ido || '')}"></label>
        <label class="seg-check"><input type="checkbox" data-seg-field="elo" ${draft.elo ? 'checked' : ''}>
          <span>${escapeHtml(t('seg.field_preheat'))}</span></label>`;
    } else {
      const people = personsOf(this._hass)
        .map(
          (person) => `<label class="chip"><input type="checkbox" data-seg-person="${escapeHtml(person.id)}"
            ${draft.sz.includes(person.id) ? 'checked' : ''}> <span>${escapeHtml(person.name)}</span></label>`,
        )
        .join('');
      rule = `
        <div class="seg-label">${escapeHtml(t(draft.tip === 'alszik' ? 'seg.field_people_sleep' : 'seg.field_people_wake'))}</div>
        <div class="chips">${people}</div>
        <div class="seg-pair">
          <label class="seg-field"><span>${escapeHtml(t('seg.field_from'))}</span>
            <input type="time" data-seg-field="tol" value="${escapeHtml(draft.tol || '')}"></label>
          <label class="seg-field"><span>${escapeHtml(t('seg.field_until'))}</span>
            <input type="time" data-seg-field="tart" value="${escapeHtml(draft.tart || '')}"></label>
        </div>
        <div class="muted">${escapeHtml(t('seg.field_window_hint'))}</div>`;
    }

    /* a new segment needs its setpoints up front: they become its helpers */
    const temps = isNew
      ? `<div class="seg-label">${escapeHtml(t('seg.field_temps'))}</div>
        <div class="tablewrap"><table class="ztable">
          <thead><tr><th class="rowhead"></th>${rooms.map((room) => `<th>${escapeHtml(room.name)}</th>`).join('')}</tr></thead>
          <tbody>${['futes', 'hutes']
            .map(
              (season) => `<tr><td class="rowhead">${escapeHtml(season === 'hutes' ? t('ui.cooling_tab') : t('ui.heating_tab'))}</td>${rooms
                .map(
                  (room) => `<td><input class="val" type="number" step="${TEMP_STEP}"
                    min="${SEGMENT_TEMP_BOUNDS[season].min}" max="${SEGMENT_TEMP_BOUNDS[season].max}"
                    value="${draft.temps?.[season]?.[room.key] ?? ''}"
                    data-seg-temp="${season}" data-room="${escapeHtml(room.key)}"></td>`,
                )
                .join('')}</tr>`,
            )
            .join('')}</tbody>
        </table></div>`
      : '';

    const error = this._segError ? `<div class="seg-error">${escapeHtml(this._segError)}</div>` : '';
    return `
      <div class="seg-edit">
        <label class="seg-field wide"><span>${escapeHtml(t('seg.field_name'))}</span>
          <input type="text" maxlength="40" data-seg-field="nev" value="${escapeHtml(draft.nev || '')}"></label>
        <div class="seg-label">${escapeHtml(t('seg.field_type'))}</div>
        <div class="chips">${types}</div>
        ${rule}
        <label class="seg-check"><input type="checkbox" data-seg-field="korr" ${draft.korr !== 0 ? 'checked' : ''}>
          <span>${escapeHtml(t('seg.field_korr'))}</span></label>
        ${temps}
        ${error}
        <div class="controls">
          <button class="btn primary" type="button" data-action="seg-save" ${this._segBusy ? 'disabled' : ''}>${escapeHtml(this._segBusy ? t('ui.saving') : t('ui.save'))}</button>
          <button class="btn" type="button" data-action="seg-cancel">${escapeHtml(t('ui.cancel'))}</button>
          ${isNew || active ? '' : `<button class="btn" type="button" data-action="seg-switch">${escapeHtml(t('seg.switch_now'))}</button>`}
          ${isNew || active || segments.list.length <= 2 ? '' : `<button class="btn danger" type="button" data-action="seg-delete">${escapeHtml(t('seg.delete'))}</button>`}
        </div>
      </div>`;
  }

  _segTableHtml(segments, rooms, t) {
    if (!rooms.length) return `<div class="muted">${escapeHtml(t('ui.no_rooms'))}</div>`;
    const table = buildSegmentTable(this._hass, this._config, this._season, rooms, segments.list);
    const head = rooms.map((room) => `<th>${escapeHtml(room.name)}</th>`).join('');
    const body = segments.list
      .map((segment) => {
        const cells = rooms
          .map((room) => {
            const cell = table[segment.id]?.[room.key];
            const obj = cell ? stateObj(this._hass, cell.entity) : null;
            if (!obj) return '<td class="muted">–</td>';
            /* the helper's own bounds, so the cooling setpoints are not
               clipped to the heating range */
            const bounds = SEGMENT_TEMP_BOUNDS[this._season === 'hutes' ? 'hutes' : 'futes'];
            const limit = (name, fallback) => {
              const value = Number(obj.attributes?.[name]);
              return Number.isFinite(value) ? value : fallback;
            };
            return `<td><input class="val" type="number" step="${limit('step', TEMP_STEP)}"
              min="${limit('min', bounds.min)}" max="${limit('max', bounds.max)}"
              value="${cell.value === null ? '' : cell.value}"
              data-action="zone-temp" data-entity="${escapeHtml(cell.entity)}"></td>`;
          })
          .join('');
        return `<tr${segment.id === segments.active?.id ? ' class="on"' : ''}>
          <td class="rowhead"><i class="zdot" style="background:${segment.colour}"></i>${escapeHtml(segment.nev)}</td>
          ${cells}
        </tr>`;
      })
      .join('');
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('seg.temps_title'))} · ${escapeHtml(this._season === 'hutes' ? t('ui.cooling_tab') : t('ui.heating_tab'))}</div>
        <div class="tablewrap">
          <table class="ztable">
            <thead><tr><th class="rowhead"></th>${head}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      </div>`;
  }

  /* --------------------------- segment actions ------------------------- */

  _segOpen(id) {
    const segments = this._segments;
    if (!segments) return;
    this._segError = null;
    if (id === '') {
      /* a new segment starts from the comfort setpoints, the likeliest base */
      const base = segments.list.find((segment) => segment.id === 'komfort') || segments.list[0];
      const temps = { futes: {}, hutes: {} };
      for (const season of ['futes', 'hutes']) {
        for (const room of this._rooms) {
          const entity = base ? zoneTempEntity(this._config, season, base.id, room.key) : null;
          const value = entity ? Number(this._hass.states[entity]?.state) : NaN;
          temps[season][room.key] = Number.isFinite(value) ? value : season === 'hutes' ? 25.5 : 21;
        }
      }
      this._segEdit = {
        id: '',
        draft: { nev: '', tip: 'ido', ido: '12:00', elo: false, sz: [], tol: '', tart: '', korr: 1, temps },
      };
    } else {
      const segment = segments.list.find((item) => item.id === id);
      if (!segment) return;
      this._segEdit = { id, draft: { ...segment, sz: [...segment.sz] } };
    }
    this._render();
  }

  _segValidate(draft, segments, isNew) {
    if (!String(draft.nev || '').trim()) return 'seg.err_name';
    if (isNew) {
      const id = segmentSlug(draft.nev);
      if (!id) return 'seg.err_name';
      if (segments.list.some((segment) => segment.id === id)) return 'seg.err_exists';
    }
    if (draft.tip === 'ido' && !/^\d{2}:\d{2}$/.test(draft.ido || '')) return 'seg.err_time';
    if (draft.tip !== 'ido') {
      if (!draft.sz.length) return 'seg.err_people';
      if (!/^\d{2}:\d{2}$/.test(draft.tol || '') || !/^\d{2}:\d{2}$/.test(draft.tart || '')) return 'seg.err_window';
    }
    return null;
  }

  async _segSave() {
    const segments = this._segments;
    const edit = this._segEdit;
    if (!segments || !edit || this._segBusy) return;
    const t = translator(getLanguage(this._config, this._hass));
    const isNew = edit.id === '';
    const draft = { ...edit.draft, nev: String(edit.draft.nev || '').trim() };
    const problem = this._segValidate(draft, segments, isNew);
    if (problem) {
      this._segError = t(problem);
      this._render();
      return;
    }

    this._segBusy = true;
    this._segError = null;
    this._render();
    try {
      if (isNew) {
        const id = segmentSlug(draft.nev);
        const s = Math.max(0, ...segments.list.map((segment) => segment.s)) + 1;
        await this._segCreate(id, { ...draft, s }, segments);
      } else {
        const segment = segments.list.find((item) => item.id === edit.id);
        const json = serialiseSegment({ ...segment, ...draft });
        if (json.length > 255) throw new Error(t('seg.err_long'));
        await this._hass.callService('input_text', 'set_value', { entity_id: segment.entity, value: json });
      }
      this._segEdit = null;
    } catch (err) {
      this._segError = String(err?.message || err);
    } finally {
      this._segBusy = false;
      this._signatures = {};
      this._render();
    }
  }

  /**
   * A new segment is a set of helpers: its definition and one setpoint per
   * room and season. They are created the way the helper dialogs do it, over
   * the websocket, with the object id as the name so the entity id comes out
   * exactly as the house logic expects; the friendly name follows after.
   */
  async _segCreate(id, draft, segments) {
    const json = serialiseSegment(draft);
    if (json.length > 255) throw new Error('255');
    const defEntity = `${segments.entities.prefix}${id}`;
    if (!this._hass.states[defEntity]) {
      const objectId = defEntity.split('.')[1];
      const item = await this._hass.callWS({
        type: 'input_text/create', name: objectId, min: 0, max: 255, mode: 'text', icon: 'mdi:timeline-clock-outline',
      });
      if (item?.id) {
        await this._hass.callWS({
          type: 'input_text/update', input_text_id: item.id, name: `Fűtés szakasz def ${draft.nev}`,
          min: 0, max: 255, mode: 'text', icon: 'mdi:timeline-clock-outline',
        }).catch(() => null);
      }
    }
    for (const season of ['futes', 'hutes']) {
      for (const room of this._rooms) {
        const entity = zoneTempEntity(this._config, season, id, room.key);
        /* a room without a cooling setpoint today gets none for the new
           segment either - the table would only show a dash for it */
        const komfort = zoneTempEntity(this._config, season, 'komfort', room.key);
        if (season === 'hutes' && !this._hass.states[komfort]) continue;
        const bounds = SEGMENT_TEMP_BOUNDS[season];
        const value = Number(draft.temps?.[season]?.[room.key]);
        if (!this._hass.states[entity]) {
          const item = await this._hass.callWS({
            type: 'input_number/create', name: entity.split('.')[1], min: bounds.min, max: bounds.max,
            step: TEMP_STEP, mode: 'box', unit_of_measurement: '°C',
            icon: season === 'hutes' ? 'mdi:snowflake-thermometer' : 'mdi:thermometer',
          });
          if (item?.id) {
            await this._hass.callWS({
              type: 'input_number/update', input_number_id: item.id,
              name: `${season === 'hutes' ? 'Hűtés' : 'Fűtés'} zóna ${draft.nev} ${room.key}`,
              min: bounds.min, max: bounds.max, step: TEMP_STEP, mode: 'box', unit_of_measurement: '°C',
              icon: season === 'hutes' ? 'mdi:snowflake-thermometer' : 'mdi:thermometer',
            }).catch(() => null);
          }
        }
        if (Number.isFinite(value)) {
          const clamped = Math.min(bounds.max, Math.max(bounds.min, value));
          await this._hass.callService('input_number', 'set_value', { entity_id: entity, value: clamped });
        }
      }
    }
    /* the definition goes in last: until it exists the house logic does not
       know the segment, so it never sees one without setpoints */
    await this._hass.callService('input_text', 'set_value', { entity_id: defEntity, value: json });
  }

  /** Removes the helpers; without the registry it at least switches the segment off. */
  async _segDelete() {
    const segments = this._segments;
    const edit = this._segEdit;
    if (!segments || !edit || edit.id === '' || edit.id === segments.active?.id) return;
    const t = translator(getLanguage(this._config, this._hass));
    if (!window.confirm(fill(t('seg.confirm_delete'), { name: edit.draft.nev }))) return;
    const segment = segments.list.find((item) => item.id === edit.id);
    if (!segment) return;
    this._segBusy = true;
    this._render();
    const remove = async (entity, domain) => {
      if (!this._hass.states[entity]) return true;
      try {
        const entry = await this._hass.callWS({ type: 'config/entity_registry/get', entity_id: entity });
        if (!entry?.unique_id) return false;
        await this._hass.callWS({ type: `${domain}/delete`, [`${domain}_id`]: entry.unique_id });
        return true;
      } catch (err) {
        return false;
      }
    };
    try {
      /* the definition goes first, so the logic forgets the segment before
         its setpoints disappear */
      const gone = await remove(segment.entity, 'input_text');
      if (!gone) {
        await this._hass.callService('input_text', 'set_value', { entity_id: segment.entity, value: '' });
      } else {
        for (const season of ['futes', 'hutes']) {
          for (const room of this._rooms) {
            await remove(zoneTempEntity(this._config, season, segment.id, room.key), 'input_number');
          }
        }
      }
      this._segEdit = null;
    } catch (err) {
      this._segError = String(err?.message || err);
    } finally {
      this._segBusy = false;
      this._signatures = {};
      this._render();
    }
  }

  /** Swaps the order with the neighbour; both definitions are written. */
  async _segMove(id, direction) {
    const list = this._segments?.list || [];
    const index = list.findIndex((segment) => segment.id === id);
    const other = list[index + direction];
    if (index < 0 || !other) return;
    const segment = list[index];
    /* equal order numbers would leave the swap undecided, so the pair gets
       the two positions it occupies on screen */
    const a = { ...segment, s: other.s === segment.s ? segment.s + direction : other.s };
    const b = { ...other, s: segment.s };
    await this._hass.callService('input_text', 'set_value', { entity_id: segment.entity, value: serialiseSegment(a) });
    await this._hass.callService('input_text', 'set_value', { entity_id: other.entity, value: serialiseSegment(b) });
  }

  /** Switches the house to a segment right now; the log keeps the moment. */
  async _segSwitch(id) {
    const segments = this._segments;
    if (!segments) return;
    const log = { ...segments.log, [id]: new Date() };
    if (stateObj(this._hass, segments.entities.log)) {
      await this._hass.callService('input_text', 'set_value', {
        entity_id: segments.entities.log, value: formatSegmentLog(log),
      });
    }
    await this._hass.callService('input_text', 'set_value', { entity_id: segments.entities.active, value: id });
    this._segEdit = null;
    this._render();
  }

  _onInput(ev) {
    const edit = this._segEdit;
    if (!edit) return;
    const field = ev.target.dataset?.segField;
    if (field === 'nev' || field === 'ido' || field === 'tol' || field === 'tart') {
      edit.draft[field] = ev.target.value;
    } else if (ev.target.dataset?.segTemp) {
      const season = ev.target.dataset.segTemp;
      const room = ev.target.dataset.room;
      /* an emptied field means "leave this one alone": Number('') is 0, and a
         zero would be written to a helper that cannot hold it */
      const value = ev.target.value === '' ? NaN : Number(ev.target.value);
      edit.draft.temps = edit.draft.temps || { futes: {}, hutes: {} };
      edit.draft.temps[season] = edit.draft.temps[season] || {};
      if (Number.isFinite(value)) edit.draft.temps[season][room] = value;
      else delete edit.draft.temps[season][room];
    }
  }

  _section(name, html) {
    if (this._signatures[name] === html) return;
    this._signatures[name] = html;
    this._sections[name].innerHTML = html;
    this._sections[name].hidden = !html;
  }

  _emptyHtml(model, t) {
    const message = this._error
      ? this._error
      : model.reason === 'loading'
        ? t('ui.loading')
        : t('ui.no_schedule');
    return `<div class="empty">${icon('calendar')}<div>${escapeHtml(message)}</div></div>`;
  }

  _headerHtml(model, t) {
    const name = escapeHtml(this._config.name || t('schedule_card_name'));
    const now = model.zoneNow
      ? `<div class="pill">${icon(ZONE_BY_KEY[model.zoneNow]?.icon || 'calendar')}${escapeHtml(
          fill(t('ui.current_zone'), { zone: t(`zone.${model.zoneNow}`, model.zoneNow) }),
        )}</div>`
      : '';

    /* the helper's own next_event is the authority; the day strip is only a
       drawing of the same data and can disagree while a save is in flight */
    const next = model.nextEvent
      ? `<div class="sub">${escapeHtml(
          fill(t('ui.next_change'), {
            zone: t(`zone.${model.zoneNow === model.zoneOn ? model.zoneOff : model.zoneOn}`),
            time: formatClock(model.nextEvent, this._hass),
          }),
        )}</div>`
      : '';

    return `
      <div class="header">
        <div>
          <div class="title">${name}</div>
          ${next}
        </div>
        <div class="spacer"></div>
        <div class="meta">${now}</div>
      </div>`;
  }

  /** One button per weekly plan, when the house runs more than one. */
  _plansHtml(groups, t) {
    if (groups.length < 2) return '';
    return `
      <div class="tabs plans">
        ${groups
          .map(
            (group, index) =>
              `<button type="button" data-action="plan" data-value="${index}" aria-pressed="${index === this._group}">
                ${escapeHtml(group.label || t('ui.plan_rooms'))}</button>`,
          )
          .join('')}
      </div>`;
  }

  _tabsHtml(t) {
    const season = this._season;
    return `
      <div class="tabs">
        <button type="button" data-action="tab" data-value="futes" aria-pressed="${season === 'futes'}">${escapeHtml(t('ui.heating_tab'))}</button>
        <button type="button" data-action="tab" data-value="hutes" aria-pressed="${season === 'hutes'}">${escapeHtml(t('ui.cooling_tab'))}</button>
      </div>`;
  }

  _daysHtml(t) {
    const today = WEEKDAYS[(new Date().getDay() + 6) % 7];
    return `
      <div class="days">
        ${WEEKDAYS.map(
          (day) =>
            `<button type="button" class="${day === today ? 'today' : ''}" data-action="day" data-value="${day}"
              aria-pressed="${day === this._day}" title="${escapeHtml(t(`day_long.${day}`))}">${escapeHtml(t(`day.${day}`))}</button>`,
        ).join('')}
      </div>`;
  }

  _timelineHtml(model, t) {
    const segments = model.days[this._day] || [];
    const blocks = segments
      .map((segment) => {
        const colour = ZONE_BY_KEY[segment.zone]?.colour || 'var(--ap-line)';
        const width = ((segment.end - segment.start) / 1440) * 100;
        const title = `${minutesToClock(segment.start)}–${minutesToClock(segment.end)} ${t(`zone.${segment.zone}`, segment.zone)}`;
        return `<i class="seg-block" style="flex:0 0 ${width.toFixed(3)}%;background:${colour}" title="${escapeHtml(title)}"></i>`;
      })
      .join('');
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.timeline_title'))}</div>
        <div class="timeline">${blocks}</div>
        <div class="hours"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
      </div>`;
  }

  /** One row per comfort band: when it starts, when it ends, and the setpoints. */
  _bandsHtml(model, rooms, t) {
    const dayKey = DAY_KEYS[this._day];
    const bands = model.blocks?.[dayKey] || [];
    const table = buildZoneTable(this._hass, this._config, this._season, rooms);

    const temps = (zone) =>
      rooms
        .map((room) => {
          const cell = table[zone]?.[room.key];
          return cell && cell.value !== null
            ? `${room.name} ${formatDecimal(cell.value, this._hass, 1)}`
            : null;
        })
        .filter(Boolean)
        .join(' · ');

    const rows = bands
      .map((band, index) => {
        const zone = ZONE_BY_KEY[model.zoneOn];
        return `
          <div class="slot" data-index="${index}">
            <i class="swatch" style="background:${zone?.colour || 'var(--ap-line)'}"></i>
            <span class="zone">${escapeHtml(t(`zone.${model.zoneOn}`, model.zoneOn))}</span>
            <input type="time" value="${escapeHtml(String(band.from).slice(0, 5))}" data-action="band-from">
            <span class="zone">–</span>
            <input type="time" value="${escapeHtml(String(band.to).slice(0, 5))}" data-action="band-to">
            <div class="spacer"></div>
            <button class="step-btn" type="button" data-action="band-remove" title="${escapeHtml(t('ui.remove_slot'))}">−</button>
            <div class="temps">${escapeHtml(temps(model.zoneOn))}</div>
          </div>`;
      })
      .join('');

    const nightNote = `<div class="muted">${icon('night')} ${escapeHtml(
      fill(t('ui.outside_bands'), { zone: t(`zone.${model.zoneOff}`, model.zoneOff) }),
    )}${temps(model.zoneOff) ? ` · ${escapeHtml(temps(model.zoneOff))}` : ''}</div>`;

    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.slots_title'))}</div>
        <div class="slots">${rows || `<div class="muted">${escapeHtml(t('ui.no_bands'))}</div>`}</div>
        ${nightNote}
        <div class="controls">
          <button class="chip" type="button" data-action="band-add">${icon('clock')}<span>${escapeHtml(t('ui.add_slot'))}</span></button>
          <button class="chip" type="button" data-action="copy-open">${icon('calendar')}<span>${escapeHtml(t('ui.copy_day'))}</span></button>
        </div>
        <div class="muted">${escapeHtml(t('ui.schedule_hint'))}</div>
      </div>`;
  }

  _copyHtml(t) {
    if (!this._copyOpen) return '';
    const boxes = WEEKDAYS.filter((day) => day !== this._day)
      .map(
        (day) =>
          `<label class="chip"><input type="checkbox" data-copy="${day}"> <span>${escapeHtml(t(`day_long.${day}`))}</span></label>`,
      )
      .join('');
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.copy_to'))}</div>
        <div class="chips">${boxes}</div>
        <div class="controls">
          <button class="btn primary" type="button" data-action="copy-apply">${escapeHtml(t('ui.save'))}</button>
          <button class="btn" type="button" data-action="copy-cancel">${escapeHtml(t('ui.cancel'))}</button>
        </div>
      </div>`;
  }

  _zonesHtml(model, rooms, t) {
    if (!rooms.length) return `<div class="muted">${escapeHtml(t('ui.no_rooms'))}</div>`;
    const zones = this._config.zones || model.zones || SCHEDULE_ZONES;
    const table = buildZoneTable(this._hass, this._config, this._season, rooms);

    const head = rooms.map((room) => `<th>${escapeHtml(room.name)}</th>`).join('');
    const body = zones
      .map((key) => {
        const zone = ZONE_BY_KEY[key];
        const cells = rooms
          .map((room) => {
            const cell = table[key]?.[room.key];
            /* a room without a setpoint for this season - the bathroom has
               no cooling - gets a dash, not an input that writes nowhere */
            if (!cell || !stateObj(this._hass, cell.entity)) return '<td class="muted">–</td>';
            return `<td><input class="val" type="number" step="${TEMP_STEP}" min="${TEMP_MIN}" max="${TEMP_MAX}"
              value="${cell.value === null ? '' : cell.value}"
              data-action="zone-temp" data-entity="${escapeHtml(cell.entity)}"></td>`;
          })
          .join('');
        return `<tr>
          <td class="rowhead"><i class="zdot" style="background:${zone?.colour || 'var(--ap-line)'}"></i>${escapeHtml(t(`zone.${key}`, key))}</td>
          ${cells}
        </tr>`;
      })
      .join('');

    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.zones_title'))} · ${escapeHtml(this._season === 'hutes' ? t('ui.cooling_tab') : t('ui.heating_tab'))}</div>
        <div class="tablewrap">
          <table class="ztable">
            <thead><tr><th class="rowhead"></th>${head}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      </div>`;
  }

  /* ------------------------------ actions ----------------------------- */

  _onClick(ev) {
    const target = ev.target.closest('[data-action]');
    if (!target || target.hasAttribute('disabled')) return;
    const { action, value } = target.dataset;

    switch (action) {
      case 'plan':
        this._group = Number(value);
        this._signatures = {};
        this._render();
        break;
      case 'tab':
        this._tab = value;
        this._signatures = {};
        this._render();
        break;
      case 'day':
        this._day = value;
        this._render();
        break;
      case 'band-add':
        this._addBand();
        break;
      case 'band-remove':
        this._removeBand(Number(target.closest('.slot').dataset.index));
        break;
      case 'copy-open':
        this._copyOpen = true;
        this._render();
        break;
      case 'copy-cancel':
        this._copyOpen = false;
        this._render();
        break;
      case 'copy-apply':
        this._applyCopy();
        break;
      case 'seg-new':
        this._segOpen('');
        break;
      case 'seg-edit': {
        const id = target.closest('[data-seg]').dataset.seg;
        if (this._segEdit?.id === id) {
          this._segEdit = null;
          this._render();
        } else this._segOpen(id);
        break;
      }
      case 'seg-cancel':
        this._segEdit = null;
        this._segError = null;
        this._render();
        break;
      case 'seg-type':
        if (this._segEdit) {
          this._segEdit.draft.tip = value;
          this._render();
        }
        break;
      case 'seg-save':
        this._segSave();
        break;
      case 'seg-delete':
        this._segDelete();
        break;
      case 'seg-switch':
        if (this._segEdit) this._segSwitch(this._segEdit.id);
        break;
      case 'seg-up':
      case 'seg-down':
        this._segMove(target.closest('[data-seg]').dataset.seg, action === 'seg-up' ? -1 : 1);
        break;
      default:
        break;
    }
  }

  _onChange(ev) {
    /* the segment editor's checkboxes live in the draft until saved */
    const edit = this._segEdit;
    if (edit && ev.target.dataset?.segPerson) {
      const id = ev.target.dataset.segPerson;
      edit.draft.sz = ev.target.checked
        ? [...new Set([...edit.draft.sz, id])]
        : edit.draft.sz.filter((person) => person !== id);
      return;
    }
    if (edit && (ev.target.dataset?.segField === 'elo' || ev.target.dataset?.segField === 'korr')) {
      edit.draft[ev.target.dataset.segField] = ev.target.dataset.segField === 'korr'
        ? (ev.target.checked ? 1 : 0)
        : ev.target.checked;
      return;
    }
    if (edit && (ev.target.dataset?.segField || ev.target.dataset?.segTemp)) {
      this._onInput(ev);
      return;
    }
    const target = ev.target.closest('[data-action]');
    if (!target) return;
    const { action } = target.dataset;

    if (action === 'zone-temp') {
      const value = Number(target.value);
      if (!target.dataset.entity || !Number.isFinite(value)) return;
      this._hass.callService('input_number', 'set_value', {
        entity_id: target.dataset.entity,
        value,
      });
      return;
    }

    if (action === 'band-from' || action === 'band-to') {
      const index = Number(target.closest('.slot').dataset.index);
      this._editBand(index, action === 'band-from' ? { from: toStored(target.value) } : { to: toStored(target.value) });
    }
  }

  _week() {
    return { ...EMPTY_WEEK, ...(this._blocksByEntity[this._entity] || {}) };
  }

  /**
   * The helper refuses overlapping or inverted ranges, so the card keeps the
   * day sorted and drops anything that would not survive the save.
   */
  _normalise(ranges) {
    return [...ranges]
      .filter((range) => clockToMinutes(range.to) > clockToMinutes(range.from))
      .sort((a, b) => clockToMinutes(a.from) - clockToMinutes(b.from))
      .filter((range, index, all) => index === 0 || clockToMinutes(all[index - 1].to) <= clockToMinutes(range.from));
  }

  _writeDay(day, ranges) {
    const week = this._week();
    week[day] = this._normalise(ranges);
    this._save(week);
  }

  _editBand(index, change) {
    const dayKey = DAY_KEYS[this._day];
    const ranges = (this._week()[dayKey] || []).map((range, position) =>
      position === index ? { ...range, ...change } : range,
    );
    this._writeDay(dayKey, ranges);
  }

  _removeBand(index) {
    const dayKey = DAY_KEYS[this._day];
    this._writeDay(
      dayKey,
      (this._week()[dayKey] || []).filter((range, position) => position !== index),
    );
  }

  /** Puts a new comfort band in the longest stretch of night. */
  _addBand() {
    const dayKey = DAY_KEYS[this._day];
    const ranges = this._week()[dayKey] || [];
    const night = (this._model.days[this._day] || []).filter(
      (segment) => segment.zone === this._model.zoneOff,
    );
    if (!night.length) return;

    const longest = night.reduce((best, segment) =>
      segment.end - segment.start > best.end - best.start ? segment : best,
    );
    const span = longest.end - longest.start;
    const from = longest.start + Math.max(0, Math.round((span / 3) / 15) * 15);
    const to = Math.min(1440, from + Math.max(60, Math.round((span / 3) / 15) * 15));
    if (to <= from) return;

    this._writeDay(dayKey, [
      ...ranges,
      { from: `${minutesToClock(from)}:00`, to: to === 1440 ? '24:00:00' : `${minutesToClock(to)}:00` },
    ]);
  }

  _applyCopy() {
    const boxes = [...this._sections.copy.querySelectorAll('[data-copy]')];
    const targets = boxes.filter((box) => box.checked).map((box) => box.dataset.copy);
    this._copyOpen = false;
    if (!targets.length) {
      this._render();
      return;
    }
    const week = this._week();
    const source = week[DAY_KEYS[this._day]] || [];
    for (const day of targets) week[DAY_KEYS[day]] = source.map((range) => ({ ...range }));
    this._save(week);
  }
}

export function registerScheduleCard() {
  if (customElements.get(SCHEDULE_CARD_NAME)) return;
  customElements.define(SCHEDULE_CARD_NAME, HeatingScheduleCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: SCHEDULE_CARD_NAME,
    name: 'Fűtés – ütemterv',
    description: 'Heti ütemterv színes idővonallal a Home Assistant beépített schedule helpere fölött, komfort sávok szerkesztésével és zónánkénti hőmérséklet-táblázattal, fűtésre és hűtésre.',
    preview: true,
    documentationURL: 'https://github.com/gabor-io/ha-appliance-custom-card',
  });
  /* eslint-disable no-console */
  console.info(
    `%c ${SCHEDULE_CARD_NAME} %c ${CARD_VERSION} `,
    'color:#fff;background:#3d9970;font-weight:700;border-radius:3px 0 0 3px',
    'color:#3d9970;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0',
  );
  /* eslint-enable no-console */
}
