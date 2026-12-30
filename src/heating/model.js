/**
 * Turns the helper entities into the three models the cards draw.
 *
 * Everything here is read-only: the cards never compute a setpoint or decide
 * a source, they only arrange what Home Assistant already decided. The one
 * exception is arithmetic the card needs for drawing - bar ratios, how long
 * the budget lasts at the current pace - which is derived, never stored.
 */

/* One source of truth for a hardware quirk: pydaikin advertises Horizontal
   and 3D on every adapter, even where the indoor unit only moves the flap up
   and down. The Daikin card learned that the hard way; this family reuses the
   same list rather than finding out again. */
import { SAFE_SWING_MODES } from '../daikin/const.js';
import {
  COMFORT_LEVELS,
  COOLING_FROM,
  COOLING_TO,
  LEARNED_SOURCES,
  PREDICT_BANDS,
  PREDICT_HOURS,
  ROOM_ACTIVE,
  ROOM_SUGGESTION,
  SCHEDULE_ZONES,
  SEGMENT_PALETTE,
  SEGMENT_TYPES,
  SOURCES,
  TEMP_MAX,
  TEMP_MIN,
  TEMP_STEP,
  TREND_CLAMP,
  WEEKDAYS,
  WINDOW_STATES,
  ZONES,
} from './const.js';
import {
  houseEntities,
  isOn,
  isUnavailable,
  listRooms,
  minutesSince,
  num,
  optionsOf,
  stateObj,
  stateOf,
  timeOf,
  zoneTempEntity,
} from './entities.js';

/** MJ per m³ of natural gas, the value the Hungarian bill settles on. */
export const DEFAULT_HEATING_VALUE = 34.92;

const clamp01 = (value) => Math.min(1, Math.max(0, value));

/**
 * Where the room is heading, and what the control will do about it.
 *
 * The heating logic does not act on the measured temperature but on a
 * half-hour forecast, so a room can be below its target and still be left
 * alone - it is already climbing fast enough. Showing the forecast is what
 * makes that look deliberate rather than broken.
 */
export function trendOf(rate, measured, target, bands) {
  if (rate === null || rate === undefined || measured === null || measured === undefined) {
    return null;
  }
  const clamped = Math.min(TREND_CLAMP, Math.max(-TREND_CLAMP, rate));
  const predicted = measured + clamped * PREDICT_HOURS;

  let verdict = null;
  if (target !== null && target !== undefined) {
    if (predicted < target + bands.start) verdict = 'start';
    else if (predicted > target + bands.stop) verdict = 'stop';
    else if (bands.hardStop !== null && measured >= target + bands.hardStop) verdict = 'stop';
  }

  return {
    rate,
    clamped,
    clipped: clamped !== rate,
    predicted,
    minutes: Math.round(PREDICT_HOURS * 60),
    direction: rate > 0.05 ? 'up' : rate < -0.05 ? 'down' : 'flat',
    verdict,
  };
}

/** `1793577484|18.2|klima|20.5|fel` -> what the card can show about it. */
export function parseLearning(raw) {
  const [started, from, source, target, direction] = String(raw).split('|');
  const startedAt = Number(started);
  return {
    raw,
    startedAt: Number.isFinite(startedAt) ? new Date(startedAt * 1000) : null,
    from: Number(from),
    source: source || null,
    target: Number(target),
    up: direction !== 'le',
  };
}

/**
 * How the room feels: a degree figure and a word.
 *
 * The word can carry a humidity note after a separator (`Meleg · párás`), so
 * the first part decides the colour and the whole string is shown as written.
 */
export function comfortOf(hass, config, key) {
  if (!key) return null;
  const feltId = `${config?.felt_prefix || 'sensor.hoerzet'}_${key}`;
  const wordId = `${config?.comfort_prefix || 'sensor.komfort'}_${key}`;
  const felt = num(hass, feltId);
  const word = stateOf(hass, wordId);
  if (felt === null && (!word || isUnavailable(word))) return null;
  const head = String(word || '').split('·')[0].trim().toLowerCase();
  return {
    felt,
    text: isUnavailable(word) ? null : word,
    level: COMFORT_LEVELS[head] || null,
  };
}

/* ------------------------------- house ------------------------------- */

export function buildHouseModel(hass, config) {
  const ids = houseEntities(config);
  const heatingValue =
    Number(config?.heating_value) || num(hass, ids.heating_value) || DEFAULT_HEATING_VALUE;

  const used = num(hass, ids.used);
  const budget = num(hass, ids.budget);
  const left = num(hass, ids.left);
  const allowed = num(hass, ids.allowed);
  const reserve = num(hass, ids.reserve);
  const daysLeft = num(hass, ids.days_left);

  const configured = used !== null || budget !== null;

  /* The bar is drawn in three pieces: what is used, where the pace marker
     sits, and the reserve kept back at the far end. Without a budget there
     is nothing to divide by, so the ratios stay null and the card says so. */
  const ratios =
    budget && budget > 0
      ? {
          used: clamp01((used || 0) / budget),
          allowed: allowed === null ? null : clamp01(allowed / budget),
          reserve: reserve === null ? 0 : clamp01(reserve / budget),
        }
      : null;

  /* green while the house is inside the pace, amber once it is ahead of it
     but still inside the budget, red once it would eat into the reserve */
  let level = 'ok';
  if (used !== null && allowed !== null && used > allowed) level = 'warn';
  if (used !== null && budget !== null && reserve !== null && used > budget - reserve) {
    level = 'bad';
  }

  const pace = num(hass, ids.pace);
  /* the daily pace needs two readings inside its window; until then the
     sensor is unavailable, which is a different thing from "zero" */
  const paceUnknown = pace === null && isUnavailable(stateOf(hass, ids.pace));
  const heatingDaily = num(hass, ids.heating_daily);
  const hotWater = num(hass, ids.hot_water_daily);
  const spendable = left === null ? null : left - (reserve || 0);
  const lastsDays = pace && pace > 0 && spendable !== null ? Math.floor(spendable / pace) : null;

  /* the balance sensor is what is left of the budget after the safety reserve
     and the gas-only forecast are taken off. A negative balance therefore
     first eats into the reserve - only past the whole reserve does the
     forecast overshoot the budget itself, and saying "overshoot" before that
     point would cry wolf over gas the household is still entitled to */
  const balance = num(hass, ids.balance);
  const cushion = reserve || 0;
  let gasOnlyOutlook = null;
  if (balance !== null) {
    if (balance >= 0) {
      gasOnlyOutlook = { state: 'ok', amount: balance, budgetLeft: balance + cushion };
      /* exactly at the edge the reserve is spent to the last cubic metre and
         nothing overshoots: `> 0` would call that an overshoot of zero, with
         an alarm to match */
    } else if (balance + cushion >= 0) {
      gasOnlyOutlook = { state: 'reserve', amount: -balance, budgetLeft: balance + cushion };
    } else {
      gasOnlyOutlook = { state: 'over', amount: -(balance + cushion), budgetLeft: 0 };
    }
  }

  /* The gas-only figure is a what-if: it is the outlook only while the house
     really is told to run on gas alone. Otherwise the house's own forecast,
     which knows how much the heat pumps carry, is the one to go by - calling
     the what-if an overshoot would alarm over gas nobody is about to burn. */
  const gasOnlyMode = stateOf(hass, ids.mode) === 'csak_gaz';
  const expectedLeft = num(hass, ids.expected);
  let outlook = gasOnlyOutlook ? { ...gasOnlyOutlook, kind: 'gas_only' } : null;
  /* a forecast sensor that is only momentarily unavailable (a restart) must
     not bring the what-if back as an alarm: then there is simply no outlook */
  const seasonal = Boolean(stateObj(hass, ids.expected)) && !gasOnlyMode;
  if (seasonal) {
    outlook = expectedLeft === null ? null : {
      kind: 'expected',
      state: expectedLeft < 0 ? 'over' : expectedLeft < cushion ? 'reserve' : 'ok',
      amount: expectedLeft < 0 ? -expectedLeft : Math.max(cushion - expectedLeft, 0),
      budgetLeft: Math.max(expectedLeft, 0),
    };
  }

  const sourceKey = stateOf(hass, ids.source);
  const source = SOURCES[sourceKey] || null;

  const manualTime = timeOf(hass, ids.manual_time);

  return {
    ok: configured,
    reason: configured ? null : 'not_configured',
    entities: ids,
    gas: {
      used,
      budget,
      left,
      allowed,
      reserve,
      daysLeft,
      ratios,
      level,
      usedMj: used === null ? null : Math.round(used * heatingValue),
      /* the bill states the budget in MJ and the m³ figure is derived from
         it, so a configured MJ value is the authority - deriving it back
         from rounded m³ would show a number the bill never mentions */
      budgetMj:
        Number(config?.budget_mj) ||
        (budget === null ? null : Math.round(budget * heatingValue)),
    },
    pace: { actual: pace, unknown: paceUnknown, heatingDaily, hotWater, lastsDays },
    forecast: { gasOnly: num(hass, ids.forecast), balance, reserve, outlook, seasonal },
    source: {
      key: isUnavailable(sourceKey) ? null : sourceKey,
      icon: source?.icon || 'info',
      accent: source?.accent || 'idle',
      reason: stateOf(hass, ids.reason),
      cooling: sourceKey === 'hutes',
    },
    season: {
      choice: stateOf(hass, ids.season_select) || null,
      active: stateOf(hass, ids.season_active) || null,
      options: optionsOf(hass, ids.season_select),
      /* the three-day outdoor average is what decides cooling in `auto`, so
         it belongs next to the season switch rather than in a tooltip */
      outdoor3: num(hass, ids.outdoor_3day),
      outside: num(hass, ids.outside),
    },
    mode: {
      key: stateOf(hass, ids.mode) || null,
      options: optionsOf(hass, ids.mode),
    },
    meter: {
      value: num(hass, ids.meter),
      manual: num(hass, ids.manual),
      lastRead: manualTime,
      stale: isOn(hass, ids.stale),
    },
    /* the heat pump's own economics: below a certain outdoor temperature
       its heat costs more than the boiler's, and that is worth saying */
    efficiency: {
      cop: num(hass, ids.cop),
      cost: num(hass, ids.heat_cost),
      costUnit: stateObj(hass, ids.heat_cost)?.attributes?.unit_of_measurement || null,
      inefficient: stateObj(hass, ids.inefficient) ? isOn(hass, ids.inefficient) : null,
    },
    flags: {
      automation: stateObj(hass, ids.automation) ? isOn(hass, ids.automation) : null,
      automationEntity: ids.automation,
      boiler: stateObj(hass, ids.boiler) ? isOn(hass, ids.boiler) : null,
      ervLock: stateObj(hass, ids.erv_lock) ? isOn(hass, ids.erv_lock) : null,
    },
    /* the away settings exist only where the house has the helpers; a card
       without them simply shows no away block */
    away: (() => {
      const cooling = stateOf(hass, ids.season_active) === 'hutes';
      const targetEntity = cooling ? ids.away_cool : ids.away_heat;
      const targetObj = stateObj(hass, targetEntity);
      const returnAt = timeOf(hass, ids.return_at);
      return {
        available: Boolean(targetObj || stateObj(hass, ids.return_at)),
        targetEntity,
        target: num(hass, targetEntity),
        min: Number(targetObj?.attributes?.min ?? (cooling ? 24 : 10)),
        max: Number(targetObj?.attributes?.max ?? (cooling ? 32 : 22)),
        step: Number(targetObj?.attributes?.step ?? 0.5),
        returnEntity: stateObj(hass, ids.return_at) ? ids.return_at : null,
        /* a return time in the past is a finished trip, not a plan */
        returnAt: returnAt && returnAt.getTime() > Date.now() ? returnAt : null,
        start: timeOf(hass, ids.return_start),
        auto: stateObj(hass, ids.away_auto) ? isOn(hass, ids.away_auto) : false,
        cooling,
      };
    })(),
  };
}

/**
 * True while a manual `hutes` would go against the season.
 *
 * The logic itself only cools between 1 May and 30 September, so a manual
 * choice outside that window is the one case the card asks about twice.
 */
export function outsideCoolingSeason(now = new Date()) {
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const after = month > COOLING_FROM.month || (month === COOLING_FROM.month && day >= COOLING_FROM.day);
  const before = month < COOLING_TO.month || (month === COOLING_TO.month && day <= COOLING_TO.day);
  return !(after && before);
}

/* ------------------------------- rooms ------------------------------- */

export function buildRoomsModel(hass, config) {
  const houseIds = houseEntities(config);
  const outside = num(hass, houseIds.outside);
  const season = stateOf(hass, houseIds.season_active) || null;

  const rooms = listRooms(config).map((room) => {
    const ids = room.entities;
    const windowState = stateOf(hass, ids.window);
    const windowMeta = WINDOW_STATES[windowState] || null;
    const windowSince = stateObj(hass, ids.window)?.last_changed
      ? new Date(stateObj(hass, ids.window).last_changed)
      : null;
    const activeKey = stateOf(hass, ids.active);
    const active = ROOM_ACTIVE[activeKey] || null;
    const suggestionKey = stateOf(hass, ids.suggestion);
    const suggestion = ROOM_SUGGESTION[suggestionKey] || null;

    const parts = room.parts.map((part) => ({
      key: part.key,
      name: part.name,
      value: num(hass, part.entity),
      humidity: num(hass, part.humidity),
      excluded: isOn(hass, part.excluded),
      comfort: comfortOf(hass, config, part.comfortKey),
    }));

    /**
     * The room thermostat.
     *
     * These are template `climate` entities the heating logic publishes for
     * exactly this purpose - they are not the Daikin or Netatmo hardware,
     * which the card still never touches. When a room has one it is the
     * control, and the helpers behind it are only read.
     */
    const climate = ids.climate ? stateObj(hass, ids.climate) : null;
    const climateTarget = climate?.attributes?.temperature;
    const climateTemp = climate?.attributes?.current_temperature;

    const target = room.readonly
      ? null
      : climateTarget !== undefined && climateTarget !== null
        ? Number(climateTarget)
        : (num(hass, ids.target_number) ?? num(hass, ids.target));

    const temperature = num(hass, ids.temperature) ?? (climateTemp ?? null);

    /* "tanul…": the learning helper holds `unix|start°C|source|target|up`
       while a measurement is running, and is empty the rest of the time */
    const learningRaw = stateOf(hass, ids.learning);
    const learning =
      learningRaw && !isUnavailable(learningRaw) && learningRaw.trim() !== ''
        ? parseLearning(learningRaw)
        : null;

    const learned = {};
    for (const source of LEARNED_SOURCES) {
      learned[source] = num(hass, room.learnedIds?.[source]);
    }

    return {
      key: room.key,
      name: room.name,
      readonly: room.readonly,
      temperature,
      target,
      climate: climate
        ? {
            entity: ids.climate,
            mode: climate.state,
            modes: climate.attributes?.hvac_modes || [],
            step: climate.attributes?.target_temp_step || TEMP_STEP,
            min: climate.attributes?.min_temp ?? TEMP_MIN,
            max: climate.attributes?.max_temp ?? TEMP_MAX,
            action: climate.attributes?.hvac_action || null,
          }
        : null,
      mode: {
        value: stateOf(hass, ids.mode),
        options: optionsOf(hass, ids.mode),
        entity: ids.mode,
      },
      learning,
      learned,
      valveOffset: num(hass, ids.offset),
      /* What the room manages right now. The logic publishes the figure; the
         card only works out the difference it belongs to, because that is
         what makes a rate comparable at all. Heating counts inside minus
         outside, cooling the other way round. */
      /* the flap. The heating logic drives the unit's temperature, mode and
         fan; the flap is the one thing it never touches, so it is the one
         thing the card may set. */
      swing: swingOf(hass, ids.ac),
      rateNow: num(hass, ids.rate_now),
      rateNowSource: stateObj(hass, ids.rate_now)?.attributes?.forras || null,
      loss: num(hass, ids.loss),
      regression: regressionOf(hass, ids.regression),
      delta:
        outside === null || temperature === null
          ? null
          : season === 'hutes'
            ? outside - temperature
            : temperature - outside,
      /* A room's heat pump is not always the house's: a smaller unit in one
         bedroom has its own COP at the same outdoor temperature. These have
         no naming rule, so they only exist when the config names them. */
      efficiency: {
        cop: num(hass, ids.cop),
        cost: num(hass, ids.heat_cost),
        costUnit: stateObj(hass, ids.heat_cost)?.attributes?.unit_of_measurement || null,
        inefficient: stateObj(hass, ids.inefficient) ? isOn(hass, ids.inefficient) : null,
      },
      /* the infrared panel reacts faster than a radiator, so a room it heats
         is judged by tighter bands - the logic does the same */
      trend: trendOf(
        num(hass, ids.trend),
        temperature,
        target,
        learned.aeno !== null ? PREDICT_BANDS.aeno : PREDICT_BANDS.default,
      ),
      humidity: num(hass, ids.humidity),
      lagging: isOn(hass, ids.lagging),
      /* The sparkline charts the first of these that REALLY exists.
         The id built from the naming rule is just a string: a room without
         its own temperature sensor still produced one, so the chart asked
         the recorder about an entity that was never there and silently drew
         nothing instead of falling back to the thermostat. */
      historyEntity: [ids.history, ids.temperature, ids.climate].find(
        (id) => id && stateObj(hass, id),
      ) || null,
      targetEntity: [ids.target_number, ids.target].find((id) => id && stateObj(hass, id)) || null,
      boost: room.boost,
      /* a room can follow its own weekly plan; the entity's state and
         next_event are enough for the row - the weekly blocks are only
         needed by the schedule card, which fetches them separately */
      schedule: roomSchedule(hass, config, room.scheduleEntity),
      comfort: comfortOf(hass, config, room.comfortKey),
      active: active ? { key: activeKey, ...active } : null,
      suggestion: suggestion
        ? {
            key: suggestionKey,
            ...suggestion,
            reason: stateOf(hass, ids.suggestion_reason),
          }
        : null,
      window: windowMeta
        ? {
            state: windowState,
            icon: windowMeta.icon,
            warn: windowMeta.warn,
            minutes: minutesSince(windowSince),
          }
        : null,
      paused: isOn(hass, ids.paused),
      override: {
        value: num(hass, ids.override),
        until: timeOf(hass, ids.override_until),
        untilEntity: ids.override_until,
        untilExists: Boolean(hass?.states?.[ids.override_until]),
        entity: ids.override,
      },
      source: {
        value: stateOf(hass, ids.source),
        options: optionsOf(hass, ids.source),
        entity: ids.source,
      },
      preheat: timeOf(hass, ids.preheat),
      preheatDirection: stateObj(hass, ids.preheat)?.attributes?.irany || null,
      frost: isOn(hass, ids.frost),
      parts,
      leading: stateOf(hass, ids.leading) || null,
      aggregation: {
        value: stateOf(hass, ids.aggregation),
        options: optionsOf(hass, ids.aggregation),
        entity: ids.aggregation,
      },
      overshoot: isOn(hass, ids.overshoot),
      unavailable: isUnavailable(stateOf(hass, ids.temperature)),
      entities: ids,
    };
  });

  return { ok: rooms.length > 0, reason: rooms.length ? null : 'no_rooms', rooms };
}

/** Which band a room is in right now, per its own schedule helper. */
export function roomSchedule(hass, config, entityId) {
  const ids = houseEntities(config);
  /* rooms on the house plan follow the segments once the house has them;
     a room with a plan of its own (the bathroom) keeps its helper */
  if (!entityId) {
    const segments = buildSegmentsModel(hass, config);
    if (segments.ok && segments.active) {
      return {
        entity: segments.entities.active,
        own: false,
        zone: segments.active.id,
        label: segments.active.nev,
        segment: true,
        nextEvent: segments.next?.time || null,
      };
    }
  }
  const entity = entityId || config?.schedule_entity || ids.schedule;
  const obj = stateObj(hass, entity);
  if (!obj) return null;
  const zoneOn = config?.zone_on || SCHEDULE_ZONES[0];
  const zoneOff = config?.zone_off || SCHEDULE_ZONES[1];
  const next = obj.attributes?.next_event ? new Date(obj.attributes.next_event) : null;
  return {
    entity,
    own: Boolean(entityId),
    zone: obj.state === 'on' ? zoneOn : zoneOff,
    nextEvent: next && Number.isFinite(next.getTime()) ? next : null,
  };
}

/* ------------------------------ segments ------------------------------ */

const ZONE_COLOURS = Object.fromEntries(ZONES.map((zone) => [zone.key, zone.colour]));

/** `"Komfort plusz!"` -> `"komfort_plusz"`, the way Home Assistant slugs a name. */
export function segmentSlug(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 24);
}

/** `"komfort:1796615100,ejszaka:1796594400"` -> `{ komfort: Date, … }` */
export function parseSegmentLog(raw) {
  const out = {};
  for (const part of String(raw || '').split(',')) {
    const [id, ts] = part.split(':');
    const seconds = Number(ts);
    if (id && Number.isFinite(seconds) && seconds > 0) out[id.trim()] = new Date(seconds * 1000);
  }
  return out;
}

export function formatSegmentLog(log) {
  return Object.entries(log)
    .map(([id, when]) => `${id}:${Math.floor((when instanceof Date ? when.getTime() : Number(when)) / 1000)}`)
    .join(',');
}

/** A definition as the house logic reads it, with defaults filled in. */
export function normaliseSegment(id, raw) {
  const def = raw && typeof raw === 'object' ? raw : {};
  const tip = SEGMENT_TYPES.includes(def.tip) ? def.tip : 'ido';
  return {
    id,
    nev: String(def.nev || id),
    s: Number.isFinite(Number(def.s)) ? Number(def.s) : 99,
    tip,
    ido: def.ido || null,
    elo: Boolean(def.elo),
    sz: Array.isArray(def.sz) ? def.sz.map(String) : [],
    tol: def.tol || null,
    tart: def.tart || null,
    korr: def.korr === 0 ? 0 : 1,
  };
}

/** The JSON stored back: only the keys the logic reads, nothing empty. */
export function serialiseSegment(segment) {
  const out = { nev: segment.nev, s: segment.s, tip: segment.tip };
  if (segment.tip === 'ido') {
    out.ido = segment.ido || '06:00';
    if (segment.elo) out.elo = 1;
  } else {
    out.sz = segment.sz || [];
    out.tol = segment.tol || '00:00';
    out.tart = segment.tart || '23:59';
  }
  if (segment.korr === 0) out.korr = 0;
  return JSON.stringify(out);
}

/** Everyone the house knows, for the "whose phone" choice. */
export function personsOf(hass) {
  return Object.values(hass?.states || {})
    .filter((obj) => obj.entity_id.startsWith('person.'))
    .map((obj) => ({
      id: obj.entity_id.slice('person.'.length),
      name: obj.attributes?.friendly_name || obj.entity_id.slice('person.'.length),
      home: obj.state === 'home',
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'hu'));
}

/**
 * The day split into the household's own segments.
 *
 * Every `input_text` whose id starts with the configured prefix holds one
 * segment as JSON; the house logic owns the switching, the card only shows
 * and edits the definitions.
 */
const SEGMENTS_CACHE = new WeakMap();

/**
 * The model is read per room by both cards, so it is built once per `hass`:
 * every segment costs a full pass over the states, and Home Assistant hands
 * us a fresh `hass` whenever anything changes.
 */
export function buildSegmentsModel(hass, config) {
  if (!hass) return computeSegmentsModel(hass, config);
  const ids = houseEntities(config);
  const key = [
    ids.segment_active, ids.segment_log, ids.segment_prefix,
    ids.segment_next, ids.segment_next_zone, ids.sleep_focus,
  ].join('|');
  let byConfig = SEGMENTS_CACHE.get(hass);
  if (!byConfig) {
    byConfig = new Map();
    SEGMENTS_CACHE.set(hass, byConfig);
  }
  if (!byConfig.has(key)) byConfig.set(key, computeSegmentsModel(hass, config));
  return byConfig.get(key);
}

function computeSegmentsModel(hass, config) {
  const ids = houseEntities(config);
  const entities = {
    active: ids.segment_active,
    log: ids.segment_log,
    prefix: ids.segment_prefix,
    next: ids.segment_next,
    nextZone: ids.segment_next_zone,
    sleepFocus: ids.sleep_focus,
  };
  const activeObj = stateObj(hass, entities.active);
  if (!activeObj || !entities.prefix) return { ok: false, entities, list: [] };

  const list = [];
  for (const obj of Object.values(hass?.states || {})) {
    if (!obj.entity_id.startsWith(entities.prefix)) continue;
    const raw = String(obj.state || '').trim();
    if (!raw.startsWith('{')) continue;
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      continue;
    }
    const segment = normaliseSegment(obj.entity_id.slice(entities.prefix.length), parsed);
    segment.entity = obj.entity_id;
    list.push(segment);
  }
  list.sort((a, b) => a.s - b.s || a.nev.localeCompare(b.nev, 'hu'));

  let extra = 0;
  for (const segment of list) {
    segment.colour = ZONE_COLOURS[segment.id] || SEGMENT_PALETTE[extra++ % SEGMENT_PALETTE.length];
  }

  const log = parseSegmentLog(stateOf(hass, entities.log));
  const activeId = isUnavailable(activeObj.state) ? null : activeObj.state;
  const active = list.find((segment) => segment.id === activeId) || null;
  if (active) active.since = log[active.id] || null;

  const nextRaw = stateOf(hass, entities.next);
  const nextTime = !isUnavailable(nextRaw) && nextRaw ? new Date(nextRaw) : null;
  const nextId = stateOf(hass, entities.nextZone);
  const nextSegment = list.find((segment) => segment.id === nextId) || null;

  return {
    ok: list.length > 0,
    entities,
    list,
    log,
    active,
    next:
      nextTime && Number.isFinite(nextTime.getTime()) && nextSegment
        ? { time: nextTime, segment: nextSegment }
        : null,
    sleepFocus: String(stateOf(hass, entities.sleepFocus) || '')
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean),
  };
}

/** The setpoint table of the segments, as `{ segment: { room: cell } }`. */
export function buildSegmentTable(hass, config, season, rooms, segments) {
  const table = {};
  for (const segment of segments) {
    table[segment.id] = {};
    for (const room of rooms) {
      const entity = zoneTempEntity(config, season, segment.id, room.key);
      table[segment.id][room.key] = { entity, value: num(hass, entity) };
    }
  }
  return table;
}

/** The flap of the room's air conditioner, with the modes that really work. */
export function swingOf(hass, entityId) {
  const obj = entityId ? stateObj(hass, entityId) : null;
  if (!obj) return null;
  const modes = (obj.attributes?.swing_modes || []).filter((mode) =>
    SAFE_SWING_MODES.includes(String(mode).toLowerCase()),
  );
  if (modes.length < 2) return null;
  const current = obj.attributes?.swing_mode || null;
  return {
    entity: entityId,
    modes,
    current,
    /* the flap moves unless swing is explicitly off */
    swinging: Boolean(current) && String(current).toLowerCase() !== 'off',
    moving: modes.find((mode) => String(mode).toLowerCase() !== 'off') || 'Vertical',
    parked: modes.find((mode) => String(mode).toLowerCase() === 'off') || 'Off',
    on: obj.state !== 'off' && !isUnavailable(obj.state),
  };
}

/**
 * What the logic learned about how the warm-up rate depends on ΔT.
 *
 * The helper holds a regression per source as
 * `{source: [n, Σx, Σy, Σx², Σxy, slope]}`, and a slope of −1 is its way of
 * saying "not enough measurements yet".
 */
export function regressionOf(hass, entityId) {
  const raw = stateOf(hass, entityId);
  if (!raw || isUnavailable(raw) || !raw.trim().startsWith('{')) return null;
  try {
    const parsed = JSON.parse(raw);
    const out = {};
    for (const [source, row] of Object.entries(parsed)) {
      if (!Array.isArray(row) || row.length < 6) continue;
      const slope = Number(row[5]);
      const count = Number(row[0]);
      if (!Number.isFinite(slope) || slope === -1) continue;
      out[source] = { slope, count: Number.isFinite(count) ? count : null };
    }
    return Object.keys(out).length ? out : null;
  } catch (err) {
    return null;
  }
}

/** The rooms whose window has been open long enough to be worth a warning. */
export function openWindows(rooms, minimumMinutes) {
  return rooms.filter(
    (room) => room.window?.warn && (room.window.minutes ?? 0) >= minimumMinutes,
  );
}

/* ----------------------------- schedule ------------------------------ */

const pad = (value) => String(value).padStart(2, '0');

export function minutesToClock(minutes) {
  const total = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

/** Monday-first weekday keys as the Home Assistant schedule helper spells them. */
export const DAY_KEYS = {
  mon: 'monday',
  tue: 'tuesday',
  wed: 'wednesday',
  thu: 'thursday',
  fri: 'friday',
  sat: 'saturday',
  sun: 'sunday',
};

/** `"21:30:00"` -> 1290; `"24:00:00"` -> 1440. */
export function clockToMinutes(value) {
  const [hours, minutes] = String(value).split(':');
  const total = Number(hours) * 60 + Number(minutes || 0);
  return Number.isFinite(total) ? total : null;
}

/**
 * Turns a day's comfort bands into a full 24 hour strip.
 *
 * The schedule helper stores only the "on" ranges, so everything between
 * them is the night band. Drawing the gaps as well is what makes the strip
 * readable: a day is never partly undefined.
 */
export function segmentsForDay(ranges, zoneOn, zoneOff) {
  const bands = (ranges || [])
    .map((range) => ({
      start: clockToMinutes(range.from),
      end: clockToMinutes(range.to),
    }))
    .filter((band) => band.start !== null && band.end !== null && band.end > band.start)
    .sort((a, b) => a.start - b.start);

  const segments = [];
  let cursor = 0;
  bands.forEach((band, index) => {
    if (band.start > cursor) {
      segments.push({ start: cursor, end: band.start, zone: zoneOff, index: null });
    }
    segments.push({ start: band.start, end: band.end, zone: zoneOn, index });
    cursor = band.end;
  });
  if (cursor < 1440) segments.push({ start: cursor, end: 1440, zone: zoneOff, index: null });
  return segments;
}

/**
 * The weekly plan, read from a built-in Home Assistant schedule helper.
 *
 * The entity itself only says on or off right now and when the next change
 * falls (`next_event`); the weekly blocks live in the helper's storage
 * collection, which the card fetches over the websocket (`schedule/list`)
 * and writes back with `schedule/update`. Verified against the schedule
 * integration: a day is a list of `{from, to}` ranges, sorted, without
 * overlap, and `24:00:00` is allowed as an end.
 */
export function buildScheduleModel(hass, config, blocks, entityOverride) {
  const ids = houseEntities(config);
  const entityId = entityOverride || config?.schedule_entity || ids.schedule;
  const obj = stateObj(hass, entityId);

  const zoneOn = config?.zone_on || SCHEDULE_ZONES[0];
  const zoneOff = config?.zone_off || SCHEDULE_ZONES[1];

  const days = {};
  for (const day of WEEKDAYS) {
    days[day] = segmentsForDay(blocks?.[DAY_KEYS[day]], zoneOn, zoneOff);
  }

  const nextEventRaw = obj?.attributes?.next_event;
  const nextEvent = nextEventRaw ? new Date(nextEventRaw) : null;

  return {
    ok: Boolean(obj) && Boolean(blocks),
    reason: obj ? (blocks ? null : 'loading') : 'no_schedule',
    entityId,
    zoneOn,
    zoneOff,
    zones: config?.zones || SCHEDULE_ZONES,
    /* on means the comfort band is running right now */
    zoneNow: obj ? (obj.state === 'on' ? zoneOn : zoneOff) : null,
    nextEvent: nextEvent && Number.isFinite(nextEvent.getTime()) ? nextEvent : null,
    days,
    blocks: blocks || null,
  };
}

/** The first band boundary after now, looking into tomorrow if needed. */
export function nextChange(days, now) {
  const todayIndex = (now.getDay() + 6) % 7; // Monday first
  const minutes = now.getHours() * 60 + now.getMinutes();
  for (let offset = 0; offset < 8; offset += 1) {
    const day = WEEKDAYS[(todayIndex + offset) % 7];
    for (const segment of days[day] || []) {
      if (segment.start === 0 && offset === 0) continue;
      if (offset > 0 || segment.start > minutes) {
        return { day, offset, start: segment.start, zone: segment.zone };
      }
    }
  }
  return null;
}

/**
 * The weekly plans in play, with the rooms that follow each.
 *
 * Most houses have one; here the bathroom warms up for a shower on its own
 * plan, so the card has to edit two and keep them apart.
 */
export function scheduleGroups(config) {
  const ids = houseEntities(config);
  const fallback = config?.schedule_entity || ids.schedule;
  const groups = new Map();

  for (const room of listRooms(config)) {
    if (room.readonly) continue;
    const entity = room.scheduleEntity || fallback;
    if (!groups.has(entity)) {
      groups.set(entity, { entity, id: room.scheduleId || null, rooms: [] });
    }
    const group = groups.get(entity);
    group.rooms.push(room);
    if (room.scheduleId) group.id = room.scheduleId;
  }

  if (!groups.size) groups.set(fallback, { entity: fallback, id: null, rooms: [] });

  /* the plan most rooms follow comes first, so the card opens on the house
     rather than on whichever room happens to be first in the config */
  return [...groups.values()]
    .sort((a, b) => b.rooms.length - a.rooms.length)
    .map((group) => ({
      ...group,
    /* a group of one or two reads better by name than as "the rooms" */
      label: group.rooms.length && group.rooms.length <= 2
        ? group.rooms.map((room) => room.name).join(', ')
        : null,
    }));
}

/** The zone setpoints of one season, as `{ zone: { room: value } }`. */
export function buildZoneTable(hass, config, season, rooms) {
  const table = {};
  for (const zone of config?.zones || SCHEDULE_ZONES) {
    table[zone] = {};
    for (const room of rooms) {
      const entity = zoneTempEntity(config, season, zone, room.key);
      table[zone][room.key] = { entity, value: num(hass, entity) };
    }
  }
  return table;
}
