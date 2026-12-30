import {
  AWAY_MODES,
  CARD_VERSION,
  HOUSE_CARD_NAME,
  HOUSE_EDITOR_NAME,
  MODES,
  SEASON_CHOICES,
  WINDOW_WARN_MINUTES,
} from './const.js';
import { fill, getLanguage, translator } from './i18n.js';
import { buildHouseModel, buildRoomsModel, openWindows, outsideCoolingSeason } from './model.js';
import { num } from './entities.js';
import { applyRoomAction, compactRowHtml } from './room-ui.js';
import { STYLES } from './styles.js';
import { icon } from '../shared/icons.js';
import { escapeHtml, formatClock, formatDecimal } from '../shared/format.js';

/* one sentence for the outlook: it fits above the reserve, it eats into the
   reserve but stays inside the budget, or it overshoots the budget. The
   expected outlook is an estimate, so it is shown in whole cubic metres and
   names the last day it speaks of. */
function forecastText(model, t, hass) {
  const { forecast, gas } = model;
  const o = forecast.outlook;
  if (!o) return '';
  if (o.kind === 'expected') {
    const values = {
      until: gas.daysLeft === null ? t('ui.period_end') : formatPeriodEnd(gas.daysLeft, hass),
      amount: formatDecimal(o.amount, hass, 0),
      reserve: formatDecimal(forecast.reserve || 0, hass, 0),
      left: formatDecimal(o.budgetLeft, hass, 0),
    };
    return fill(t(`ui.expected_${o.state}`), values);
  }
  const values = {
    balance: formatDecimal(o.amount, hass, 1),
    reserve: formatDecimal(forecast.reserve || 0, hass, 0),
    left: formatDecimal(o.budgetLeft, hass, 1),
  };
  const key = o.state === 'ok' ? 'ui.forecast_ok' : o.state === 'reserve' ? 'ui.forecast_reserve' : 'ui.forecast_bad';
  return fill(t(key), values);
}

/* `daysLeft` counts today, so the last day of the period is one less away */
function formatPeriodEnd(daysLeft, hass) {
  const end = new Date();
  end.setDate(end.getDate() + Math.max(Math.round(daysLeft) - 1, 0));
  return end.toLocaleDateString(hass?.locale?.language || hass?.language || undefined, {
    month: 'long',
    day: 'numeric',
  });
}

export const HOUSE_DEFAULTS = {
  language: 'auto',
  compact: false,
  animate: true,
  show_gas: true,
  show_pace: true,
  show_forecast: true,
  show_source: true,
  show_mode: true,
  show_meter: true,
  show_rooms: true,
  show_switches: true,
  show_power_note: false,
};

const SECTIONS = ['header', 'alerts', 'gas', 'pace', 'source', 'mode', 'rooms', 'meter'];

/** House-level card: the gas budget, what is heating the house, and why. */
export class HouseHeatingCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement(HOUSE_EDITOR_NAME);
  }

  static getStubConfig() {
    return { type: `custom:${HOUSE_CARD_NAME}` };
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._sections = {};
    this._signatures = {};
    this._built = false;
    /* a season the user picked that needs a second look - held here, not
       written, until they answer */
    this._pendingSeason = null;
    /* which rooms the list is showing in full */
    this._open = new Set();
  }

  setConfig(config) {
    this._config = { ...HOUSE_DEFAULTS, ...(config || {}) };
    this._signatures = {};
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  connectedCallback() {
    // the age of an open window keeps counting between state updates
    this._timer = window.setInterval(() => this._render(), 60000);
  }

  disconnectedCallback() {
    if (this._timer) window.clearInterval(this._timer);
    this._timer = undefined;
  }

  getCardSize() {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  /* ------------------------------------------------------------------ */

  _build() {
    const style = document.createElement('style');
    style.textContent = STYLES;
    const card = document.createElement('ha-card');
    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    wrap.addEventListener('click', (ev) => this._onClick(ev));
    wrap.addEventListener('change', (ev) => this._onChange(ev));

    for (const name of SECTIONS) {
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
    const model = buildHouseModel(this._hass, this._config);
    const rooms = buildRoomsModel(this._hass, this._config).rooms;
    this._model = model;
    this._rooms = rooms;

    const classes = ['wrap', `accent-${model.source.accent}`];
    /* while the house is cooling the gas budget is not the story of the day,
       so it stays on the card - the limit is still a limit - but steps back */
    if (model.season.active === 'hutes') classes.push('cooling');
    if (this._config.compact) classes.push('compact');
    if (!this._config.animate) classes.push('no-animation');
    const className = classes.join(' ');
    if (this._wrap.className !== className) this._wrap.className = className;

    this._section('header', this._headerHtml(model, t));
    this._section('alerts', this._alertsHtml(model, rooms, t));
    this._section('gas', this._config.show_gas ? this._gasHtml(model, t) : '');
    this._section('pace', this._config.show_pace ? this._paceHtml(model, t) : '');
    this._section('source', this._config.show_source ? this._sourceHtml(model, t) : '');
    this._section('mode', this._config.show_mode ? this._modeHtml(model, t) : '');
    this._section('rooms', this._config.show_rooms ? this._roomsHtml(rooms, t) : '');
    this._section('meter', this._config.show_meter ? this._meterHtml(model, t) : '');
  }

  /** Replaces a section only when its markup actually changed. */
  _section(name, html) {
    if (this._signatures[name] === html) return;
    this._signatures[name] = html;
    this._sections[name].innerHTML = html;
    this._sections[name].hidden = !html;
    if (name === 'meter') this._restoreMeterInput();
  }

  /* ----------------------------- sections ---------------------------- */

  _headerHtml(model, t) {
    const name = escapeHtml(this._config.name || t('house_card_name'));
    const season = model.season.active
      ? `<div class="pill">${icon(model.season.active === 'hutes' ? 'snowflake' : 'heat')}${escapeHtml(t(`season.${model.season.active}`))}</div>`
      : '';
    const note =
      this._config.show_power_note
        ? `<span class="tag bad" title="${escapeHtml(t('ui.power_budget'))}">${icon('alert')}${escapeHtml(t('ui.power_budget'))}</span>`
        : '';
    return `
      <div class="header">
        <div>
          <div class="title" data-action="more-info">${name}</div>
        </div>
        <div class="spacer"></div>
        <div class="meta">${note}${season}</div>
      </div>`;
  }

  _alertsHtml(model, rooms, t) {
    const alerts = [];

    if (model.meter.stale) {
      alerts.push(`<div class="alert error">${icon('alert')}<span>${escapeHtml(t('ui.stale'))}</span></div>`);
    }

    /* only a forecast past the whole reserve is an alarm; using part of the
       reserve is what the reserve is for, and the pace section says so */
    if (model.forecast.outlook?.state === 'over') {
      alerts.push(
        `<div class="alert">${icon('heat')}<span>${escapeHtml(forecastText(model, t, this._hass))}</span></div>`,
      );
    }

    /* an open window matters only while the house is spending energy on
       that room, so the warning rides on the heating season, not the clock */
    if (model.season.active !== 'atmeneti') {
      const outside = num(this._hass, model.entities.outside);
      for (const room of openWindows(rooms, WINDOW_WARN_MINUTES)) {
        const values = {
          room: room.name,
          minutes: room.window.minutes,
          state: t(`window.${room.window.state}`).toLowerCase(),
          temp: outside === null ? '' : formatDecimal(outside, this._hass, 0),
        };
        const text = outside === null ? fill(t('ui.window_warn'), values) : fill(t('ui.window_warn_cold'), values);
        alerts.push(`<div class="alert">${icon('window_open')}<span>${escapeHtml(text)}</span></div>`);
      }
    }

    if (model.efficiency.inefficient) {
      alerts.push(
        `<div class="alert">${icon('ac')}<span>${escapeHtml(t('ui.inefficient'))}</span></div>`,
      );
    }

    if (model.flags.boiler === false && ['gaz', 'hibrid'].includes(model.source.key)) {
      alerts.push(`<div class="alert">${icon('info')}<span>${escapeHtml(t('ui.boiler_off'))}</span></div>`);
    }
    if (model.flags.ervLock) {
      alerts.push(`<div class="alert info">${icon('info')}<span>${escapeHtml(t('ui.erv_lock'))}</span></div>`);
    }

    return alerts.length ? `<div class="alerts">${alerts.join('')}</div>` : '';
  }

  _gasHtml(model, t) {
    const { gas } = model;
    if (!gas.ratios) {
      return `<div class="section"><div class="section-title">${escapeHtml(t('ui.budget'))}</div>
        <div class="muted">${escapeHtml(t('ui.not_configured'))}</div></div>`;
    }

    const pct = (value) => `${(value * 100).toFixed(2)}%`;
    const paceMarker =
      gas.ratios.allowed === null
        ? ''
        : `<i class="pace" style="left:${pct(gas.ratios.allowed)}"></i>`;
    const reserve = gas.ratios.reserve
      ? `<i class="reserve" style="width:${pct(gas.ratios.reserve)}"></i>`
      : '';

    const mj =
      gas.usedMj === null || gas.budgetMj === null
        ? ''
        : `<div class="mj">${escapeHtml(fill(t('ui.megajoule'), { value: formatDecimal(gas.usedMj, this._hass, 0) }))} / ${escapeHtml(fill(t('ui.megajoule'), { value: formatDecimal(gas.budgetMj, this._hass, 0) }))}</div>`;

    const days =
      gas.daysLeft === null
        ? ''
        : `<span>${escapeHtml(fill(t('ui.days_left'), { days: formatDecimal(gas.daysLeft, this._hass, 0) }))}</span>`;

    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.budget'))}</div>
        <div class="barline">
          <div>
            <div class="big">${escapeHtml(
              fill(t('ui.used_of'), {
                used: formatDecimal(gas.used, this._hass, 1),
                total: formatDecimal(gas.budget, this._hass, 1),
              }),
            )}</div>
            ${mj}
          </div>
          <div class="muted">${escapeHtml(t('ui.left'))}: <b>${escapeHtml(formatDecimal(gas.left, this._hass, 1))} m³</b></div>
        </div>
        <div class="gasbar level-${gas.level}">
          <i class="fill" style="width:${pct(gas.ratios.used)}"></i>
          ${reserve}${paceMarker}
        </div>
        <div class="legend">
          <span><i class="dot pace"></i>${escapeHtml(t('ui.pace_marker'))}: ${escapeHtml(formatDecimal(gas.allowed, this._hass, 0))} m³</span>
          <span><i class="dot reserve"></i>${escapeHtml(t('ui.reserve'))}: ${escapeHtml(formatDecimal(gas.reserve, this._hass, 0))} m³</span>
          ${days}
        </div>
      </div>`;
  }

  _paceHtml(model, t) {
    const { pace, forecast, gas } = model;
    if (pace.actual === null && !pace.unknown && pace.heatingDaily === null) return '';

    const allowedTotal =
      pace.heatingDaily === null ? null : pace.heatingDaily + (pace.hotWater || 0);
    /* the allowance is a flat average up to the end of the period, summer
       included, so in winter the real pace is always above it. With a seasonal
       forecast at hand that alone is no warning - the forecast decides. */
    const { seasonal } = forecast;
    const over = seasonal
      ? forecast.outlook?.state === 'over'
      : allowedTotal !== null && pace.actual !== null && pace.actual > allowedTotal;

    const boxes = [
      `<div class="pacebox${over ? ' over' : ''}">
        <div class="k">${escapeHtml(t('ui.pace_actual'))}</div>
        <div class="v">${escapeHtml(pace.unknown ? '–' : formatDecimal(pace.actual, this._hass, 1))}</div>
        <div class="u">${escapeHtml(pace.unknown ? t('ui.pace_unknown') : t('ui.per_day'))}</div>
      </div>`,
      allowedTotal === null
        ? ''
        : `<div class="pacebox">
            <div class="k">${escapeHtml(t(seasonal ? 'ui.pace_average' : 'ui.pace_allowed'))}</div>
            <div class="v">${escapeHtml(formatDecimal(allowedTotal, this._hass, 1))}</div>
            <div class="u">${escapeHtml(t('ui.per_day'))}</div>
          </div>`,
    ].join('');

    const lasts =
      pace.lastsDays === null || seasonal
        ? ''
        : gas.daysLeft !== null && pace.lastsDays < gas.daysLeft
          ? `<div class="muted">${escapeHtml(t('ui.lasts_short'))}</div>`
          : `<div class="muted">${escapeHtml(fill(t('ui.lasts'), { days: pace.lastsDays }))}</div>`;

    const hotWater =
      pace.hotWater === null
        ? ''
        : `<div class="muted">${escapeHtml(fill(t('ui.hot_water'), { value: formatDecimal(pace.hotWater, this._hass, 1) }))}</div>`;

    const forecastLine =
      !this._config.show_forecast || !forecast.outlook
        ? ''
        : `<div class="muted">${escapeHtml(forecastText(model, t, this._hass))}</div>`;

    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.pace_title'))}</div>
        <div class="pacegrid">${boxes}</div>
        ${lasts}${hotWater}${forecastLine}
      </div>`;
  }

  _sourceHtml(model, t) {
    if (!model.source.key) return '';
    const label = t(`source.${model.source.key}`, t('source.unknown'));
    const why = model.source.reason ? `<div class="why">${escapeHtml(model.source.reason)}</div>` : '';

    /* what the heat pump's heat is worth right now - only when the house
       publishes the numbers, since they are its own calculation */
    const { cop, cost, costUnit } = model.efficiency;
    const economics = [
      cop === null ? null : fill(t('ui.cop'), { value: formatDecimal(cop, this._hass, 1) }),
      cost === null
        ? null
        : `${formatDecimal(cost, this._hass, 1)} ${costUnit || t('ui.cost_unit')}`,
    ].filter(Boolean);
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(this._sourceTitle(model, t))}</div>
        <div class="sourcebox">
          <div class="ring">${icon(model.source.icon)}</div>
          <div>
            <div class="label">${escapeHtml(label)}</div>
            ${why}
            ${economics.length ? `<div class="why">${icon('gauge')} ${escapeHtml(economics.join(' · '))}</div>` : ''}
          </div>
        </div>
      </div>`;
  }

  /** "Most fűt" would be a lie while nothing is running. */
  _sourceTitle(model, t) {
    if (model.source.cooling) return t('ui.source_cooling');
    if (model.source.key === 'ki') return t('ui.source_idle');
    return t('ui.source_title');
  }

  _modeHtml(model, t) {
    const modeButtons = this._segment(
      MODES.filter((mode) => !model.mode.options.length || model.mode.options.includes(mode.key)),
      model.mode.key,
      'mode',
      t,
    );
    const seasonButtons = this._segment(
      SEASON_CHOICES.filter(
        (season) => !model.season.options.length || model.season.options.includes(season.key),
      ),
      model.season.choice,
      'season',
      t,
    );

    /* the logic can disagree with the chosen mode - the budget is the one
       thing that overrules a person - and then the card says so out loud */
    const overridden =
      model.mode.key === 'csak_gaz' && ['klima', 'hibrid'].includes(model.source.key)
        ? `<div class="muted">${icon('info')} ${escapeHtml(t('ui.overridden'))}</div>`
        : '';

    /* in `auto` the three-day outdoor average is what decides cooling, so it
       is the one number that explains the season switch */
    const outdoor =
      model.season.outdoor3 === null
        ? ''
        : `<div class="muted">${escapeHtml(
            fill(t('ui.outdoor_3day'), {
              value: formatDecimal(model.season.outdoor3, this._hass, 1),
            }),
          )}</div>`;

    const confirm = this._pendingSeason
      ? `<div class="confirm">
          <div class="q">${escapeHtml(t('ui.cool_confirm'))}</div>
          <div class="hint">${escapeHtml(t('ui.cool_confirm_hint'))}</div>
          <div class="row">
            <button class="btn primary" type="button" data-action="season-confirm">${escapeHtml(t('ui.yes'))}</button>
            <button class="btn" type="button" data-action="season-cancel">${escapeHtml(t('ui.cancel'))}</button>
          </div>
        </div>`
      : '';

    /* the master switch: with it off the logic stops deciding anything, so
       it belongs above the mode rather than hidden among the details */
    /* These three are switches, not readings. The boiler one matters most:
       it is what someone flips when they light the gas boiler, and reading
       it without being able to set it made the card a dead end. */
    const toggle = (flag, entity, iconName, label) =>
      flag === null
        ? ''
        : `<button class="chip" type="button" data-action="toggle-flag" data-entity="${escapeHtml(entity)}"
            aria-pressed="${flag}">${icon(iconName)}<span>${escapeHtml(t(label))}</span></button>`;

    const switches = [
      toggle(model.flags.automation, model.entities.automation, 'auto', 'ui.automation'),
      this._config.show_switches === false
        ? ''
        : toggle(model.flags.boiler, model.entities.boiler, 'heat', 'ui.boiler'),
      this._config.show_switches === false
        ? ''
        : toggle(model.flags.ervLock, model.entities.erv_lock, 'exhaust', 'ui.erv_lock_switch'),
    ]
      .filter(Boolean)
      .join('');
    const automation = switches;

    return `
      <div class="section">
        ${automation ? `<div class="chips">${automation}</div>` : ''}
        <div class="section-title">${escapeHtml(t('ui.mode_title'))}</div>
        <div class="seg" data-group="mode">${modeButtons}</div>
        ${this._awayHtml(model, t)}
        <div class="section-title">${escapeHtml(t('ui.season_title'))}</div>
        <div class="seg" data-group="season">${seasonButtons}</div>
        ${outdoor}${overridden}${confirm}
      </div>`;
  }

  /**
   * Away settings, shown while the house is in an away mode.
   *
   * One target for every room (heating or cooling, by season) and the time
   * someone comes back: the logic works out when to switch back so the
   * rooms are at their comfort value by then, and the card says when that
   * will be. Picking the mode first and then the details keeps the block
   * out of the way on an ordinary day.
   */
  _awayHtml(model, t) {
    const away = model.away;
    if (!away?.available || !AWAY_MODES.includes(model.mode.key)) return '';
    const dec = (value) => formatDecimal(value, this._hass, 1);

    /* frost guard is a fixed 12 C in the logic, so there is nothing to set */
    const target =
      away.target === null || model.mode.key === 'fagyvedelem'
        ? ''
        : `<div class="away-row">
            <span class="away-label">${escapeHtml(t(away.cooling ? 'ui.away_target_cool' : 'ui.away_target'))}</span>
            <span class="away-step">
              <button class="step-btn" type="button" data-action="away-step" data-value="-1"
                ${away.target <= away.min ? 'disabled' : ''} aria-label="-">&minus;</button>
              <b>${escapeHtml(dec(away.target))} &deg;C</b>
              <button class="step-btn" type="button" data-action="away-step" data-value="1"
                ${away.target >= away.max ? 'disabled' : ''} aria-label="+">+</button>
            </span>
          </div>`;

    const pad = (n) => String(n).padStart(2, '0');
    const local = (d) =>
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const clear = away.returnAt
      ? `<button class="step-btn" type="button" data-action="away-return-clear"
          aria-label="${escapeHtml(t('ui.away_return_clear'))}">&#10005;</button>`
      : '';
    /* the floor of the picker is midnight today, not "now": a `min` that
       moves every minute changes this section's html every minute, and the
       card would then replace the field under the finger that is filling
       it in. A time already past is refused on save anyway. */
    const midnight = new Date();
    midnight.setHours(0, 0, 0, 0);
    const returnRow = !away.returnEntity
      ? ''
      : `<div class="away-row">
          <span class="away-label">${escapeHtml(t('ui.away_return'))}</span>
          <span class="away-step">
            <input type="datetime-local" data-action="away-return" min="${local(midnight)}"
              value="${away.returnAt ? local(away.returnAt) : ''}">
            ${clear}
          </span>
        </div>`;

    const notes = [];
    if (away.auto) notes.push(t('ui.away_auto'));
    if (away.returnAt && away.start) {
      notes.push(
        fill(t(away.cooling ? 'ui.away_start_cool' : 'ui.away_start'), {
          time: this._when(away.start),
          back: this._when(away.returnAt),
        }),
      );
    } else if (!away.returnAt) {
      notes.push(t('ui.away_no_return'));
    }

    return `
      <div class="away">
        ${target}${returnRow}
        ${notes.map((note) => `<div class="muted">${escapeHtml(note)}</div>`).join('')}
      </div>`;
  }

  /** The five rooms in one line each, opening into the full row on a tap. */
  _roomsHtml(rooms, t) {
    if (!rooms.length) return '';
    const options = {
      t,
      hass: this._hass,
      season: this._model.season.active,
      showBoost: true,
    };
    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('rooms_card_name'))}</div>
        <div class="rooms">${rooms
          .map((room) => compactRowHtml(room, { ...options, expanded: this._open.has(room.key) }))
          .join('')}</div>
      </div>`;
  }

  _segment(items, current, group, t) {
    return items
      .map(
        (item) => `<button type="button" data-action="${group}" data-value="${escapeHtml(item.key)}"
          aria-pressed="${item.key === current}">${icon(item.icon)}<span>${escapeHtml(t(`${group}.${item.key}`))}</span></button>`,
      )
      .join('');
  }

  _meterHtml(model, t) {
    const { meter } = model;
    const last = meter.lastRead
      ? `<div class="muted">${escapeHtml(fill(t('ui.meter_last'), { when: this._when(meter.lastRead) }))}</div>`
      : '';
    const reading =
      meter.value === null
        ? ''
        : `<div class="muted">${escapeHtml(t('ui.meter_value'))}: <b>${escapeHtml(formatDecimal(meter.value, this._hass, 2))} m³</b></div>`;

    return `
      <div class="section">
        <div class="section-title">${escapeHtml(t('ui.meter_title'))}</div>
        ${reading}
        <div class="meter">
          <label class="field">
            <span>${escapeHtml(t('ui.meter_manual'))}</span>
            <!-- A number input is wrong here: on a Hungarian keyboard the
                 decimal key types a comma, which makes the field invalid, and
                 an invalid number input reads back as an empty string - so the
                 reading silently never arrived. A text field keeps what was
                 typed and the card does the parsing. -->
            <input type="text" inputmode="decimal" pattern="[0-9]*[.,]?[0-9]*"
              data-action="meter-input" autocomplete="off"
              placeholder="${escapeHtml(formatDecimal(meter.manual ?? meter.value, this._hass, 2))}">
          </label>
          <button class="btn primary" type="button" data-action="meter-save">${icon('check')}<span>${escapeHtml(t('ui.meter_save'))}</span></button>
        </div>
        ${this._meterError ? `<div class="note bad">${icon('alert')} ${escapeHtml(t('ui.meter_invalid'))}</div>` : ''}
        ${last}
      </div>`;
  }

  _when(date) {
    const today = new Date();
    const sameDay = date.toDateString() === today.toDateString();
    const clock = formatClock(date, this._hass);
    if (sameDay) return clock;
    const locale = this._hass?.locale?.language || 'hu';
    try {
      return `${new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }).format(date)} ${clock}`;
    } catch (err) {
      return clock;
    }
  }

  /** The typed reading survives a re-render, so state updates do not eat it. */
  _restoreMeterInput() {
    const input = this._sections.meter?.querySelector('[data-action="meter-input"]');
    if (input && this._meterDraft !== undefined) input.value = this._meterDraft;
    if (input && !input.dataset.bound) {
      input.dataset.bound = '1';
      input.addEventListener('input', () => {
        this._meterDraft = input.value;
        if (this._meterError) {
          this._meterError = false;
          this._render();
        }
      });
    }
  }

  /* ------------------------------ actions ----------------------------- */

  _onClick(ev) {
    const target = ev.target.closest('[data-action]');
    if (!target || target.hasAttribute('disabled')) return;
    const { action, value } = target.dataset;
    const model = this._model;
    if (!model) return;

    switch (action) {
      case 'more-info':
        this._moreInfo(model.entities.source);
        break;
      case 'mode':
        this._select(model.entities.mode, value);
        break;
      case 'season':
        this._chooseSeason(value);
        break;
      case 'season-confirm': {
        const wanted = this._pendingSeason;
        this._pendingSeason = null;
        this._select(model.entities.season_select, wanted);
        break;
      }
      case 'season-cancel':
        this._pendingSeason = null;
        this._render();
        break;
      case 'meter-save':
        this._saveMeter();
        break;
      case 'away-step': {
        const away = model.away;
        if (!away?.targetEntity || away.target === null) break;
        const next = Math.min(away.max, Math.max(away.min, away.target + Number(value) * away.step));
        this._haptic('light');
        this._call('input_number', 'set_value', {
          entity_id: away.targetEntity,
          value: Math.round(next * 10) / 10,
        });
        break;
      }
      case 'away-return-clear':
        /* a return time in the past is how "no return planned" is stored:
           input_datetime has no empty value */
        if (model.away?.returnEntity) {
          this._haptic('light');
          this._call('input_datetime', 'set_datetime', {
            entity_id: model.away.returnEntity,
            timestamp: Math.floor(Date.now() / 1000) - 60,
          });
        }
        break;
      case 'toggle-flag':
        this._haptic('medium');
        this._call('input_boolean', 'toggle', { entity_id: target.dataset.entity });
        break;
      case 'toggle-room':
        if (this._open.has(target.dataset.room)) this._open.delete(target.dataset.room);
        else this._open.add(target.dataset.room);
        this._render();
        break;
      case 'step':
      case 'boost':
      case 'override':
      case 'override-cancel':
      case 'hvac':
      case 'swing':
        this._roomAction(target);
        break;
      default:
        break;
    }
  }

  _onChange(ev) {
    const target = ev.target.closest('[data-action]');
    if (target && ['source', 'aggregation', 'override-until'].includes(target.dataset.action)) {
      this._roomAction(target);
    }
    if (target?.dataset.action === 'away-return') this._saveReturn(target.value);
  }

  /**
   * The return time from a `datetime-local` field.
   *
   * The field gives local wall-clock time without a zone, which is exactly
   * what `input_datetime.set_datetime` takes as `datetime`. A time already
   * past is refused: it would read as "no return planned".
   */
  _saveReturn(raw) {
    const entity = this._model?.away?.returnEntity;
    if (!entity || !raw) return;
    const when = new Date(raw);
    if (!Number.isFinite(when.getTime()) || when.getTime() <= Date.now()) return;
    this._haptic('light');
    this._call('input_datetime', 'set_datetime', {
      entity_id: entity,
      datetime: `${raw.replace('T', ' ')}:00`.slice(0, 19),
    });
  }

  _roomAction(target) {
    const room = this._rooms?.find((item) => item.key === target.dataset.room);
    if (!room) return;
    const changed = applyRoomAction({
      hass: this._hass,
      config: this._config,
      room,
      action: target.dataset.action,
      target,
    });
    if (changed) this._haptic(target.dataset.action === 'boost' ? 'medium' : 'light');
  }

  /**
   * Cooling in the middle of the heating season is a question, not a tap.
   *
   * The logic never does it on its own between October and April, so a card
   * that just wrote the helper would turn a mis-tap into a cold house.
   */
  _chooseSeason(value) {
    if (value === 'hutes' && outsideCoolingSeason()) {
      this._pendingSeason = value;
      this._render();
      return;
    }
    this._pendingSeason = null;
    this._select(this._model.entities.season_select, value);
  }

  /**
   * Reads what was typed, in whichever way it was typed.
   *
   * A Hungarian keyboard writes `24781,42`, and a thousands separator or a
   * stray space is just as likely from a phone. Anything that is not a
   * number says so on the card: a reading that quietly goes nowhere is worse
   * than one that is refused.
   */
  _saveMeter() {
    const input = this._sections.meter?.querySelector('[data-action="meter-input"]');
    const raw = input?.value ?? '';
    const cleaned = String(raw).trim().replace(/\s|\u00a0/g, '').replace(',', '.');
    const value = Number(cleaned);

    if (cleaned === '' || !Number.isFinite(value)) {
      this._meterError = true;
      this._render();
      return;
    }

    /* The draft is dropped BEFORE the service call, and the field is cleared
       from a fresh lookup afterwards. Setting the helper changes this very
       section's placeholder, so the state update that follows re-renders it
       and hands back a new input element - clearing the captured one would
       be clearing a node that is no longer on screen. */
    this._meterError = false;
    this._meterDraft = '';
    this._haptic('medium');
    this._call('input_number', 'set_value', {
      entity_id: this._model.entities.manual,
      /* the helper's own step is finer than the meter's dial; rounding here
         keeps float noise out of the stored reading */
      value: Math.round(value * 1000) / 1000,
    });
    this._render();
    const live = this._sections.meter?.querySelector('[data-action="meter-input"]');
    if (live) live.value = '';
  }

  _select(entityId, option) {
    if (!entityId || !option) return;
    this._haptic('light');
    this._call('input_select', 'select_option', { entity_id: entityId, option });
  }

  _call(domain, service, data) {
    this._hass?.callService?.(domain, service, data);
  }

  _haptic(kind) {
    this.dispatchEvent(new CustomEvent('haptic', { bubbles: true, composed: true, detail: kind }));
  }

  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(
      new CustomEvent('hass-more-info', {
        detail: { entityId },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

export function registerHouseCard() {
  if (customElements.get(HOUSE_CARD_NAME)) return;
  customElements.define(HOUSE_CARD_NAME, HouseHeatingCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: HOUSE_CARD_NAME,
    name: 'Fűtés és gázkeret',
    description: 'A gázkeret állása ütemjelölővel, a napi ütem, az aktív fűtési forrás az indoklásával, üzemmód- és évszakváltó, és a gázóra kézi leolvasása.',
    preview: true,
    documentationURL: 'https://github.com/gabor-io/ha-appliance-custom-card',
  });
  /* eslint-disable no-console */
  console.info(
    `%c ${HOUSE_CARD_NAME} %c ${CARD_VERSION} `,
    'color:#fff;background:#e8710a;font-weight:700;border-radius:3px 0 0 3px',
    'color:#e8710a;background:#fff3e0;font-weight:700;border-radius:0 3px 3px 0',
  );
  /* eslint-enable no-console */
}
