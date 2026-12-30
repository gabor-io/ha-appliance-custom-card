/**
 * Domain constants for the heating family: the house card, the room list and
 * the weekly schedule editor.
 *
 * The three cards read **helper entities**, never the appliances. The heating
 * logic lives in Home Assistant and owns the `climate.*` entities; a card that
 * wrote a thermostat directly would fight that logic, so every control here
 * writes an `input_*` helper or calls a script and then waits for the logic to
 * act. See `docs/heating-capabilities.md` for the full contract.
 */

export const HOUSE_CARD_NAME = 'house-heating-card';
export const HOUSE_EDITOR_NAME = 'house-heating-card-editor';
export const ROOMS_CARD_NAME = 'heating-rooms-card';
export const ROOMS_EDITOR_NAME = 'heating-rooms-card-editor';
export const SCHEDULE_CARD_NAME = 'heating-schedule-card';
export const SCHEDULE_EDITOR_NAME = 'heating-schedule-card-editor';

// replaced by the build with the version from package.json
export const CARD_VERSION =
  typeof __CARD_VERSION__ === 'string' ? __CARD_VERSION__ : 'dev';

/**
 * The house-wide entities, with the defaults of the reference installation.
 * Every one of them can be overridden from `entities:` in the card config.
 */
export const HOUSE_ENTITIES = {
  meter: 'sensor.gazora_allas',
  manual: 'input_number.gazora_kezi_allas',
  manual_time: 'input_datetime.gazora_kezi_idopont',
  stale: 'binary_sensor.gazadat_elavult',

  budget: 'sensor.gazkeret_m3',
  used: 'sensor.gazkeret_felhasznalt',
  left: 'sensor.gazkeret_maradek',
  allowed: 'sensor.gazkeret_megengedett_eddig',
  reserve: 'input_number.gazkeret_tartalek',
  days_left: 'sensor.gazkeret_hatralevo_nap',

  pace: 'sensor.gaz_napi_utem',
  heating_daily: 'sensor.gaz_futesi_keret_napi',
  hot_water_daily: 'input_number.gaz_melegviz_napi',
  forecast: 'sensor.gaz_elorejelzes_csak_gaz',
  balance: 'sensor.gaz_elorejelzes_egyenleg',
  /* what the house itself expects to have left of the budget at the end of
     the period, running the way it actually runs (heat pumps included) */
  expected: 'sensor.gazkeret_varhato_maradek',
  heating_value: 'input_number.gaz_egesho',

  mode: 'input_select.futes_mod',
  season_select: 'input_select.klima_evszak',
  season_active: 'sensor.klima_evszak_aktiv',
  source: 'sensor.futes_forras',
  reason: 'sensor.futes_forras_indoklas',
  boiler: 'input_boolean.kazan_uzemkesz',
  automation: 'input_boolean.futes_automatika',
  erv_lock: 'input_boolean.szellozteto_gaz_retesz',
  /* away: one target for every room, a return time the house heats (or
     cools) towards, and the moment the logic will switch back for it */
  away_heat: 'input_number.futes_tavollet_cel',
  away_cool: 'input_number.hutes_tavollet_cel',
  return_at: 'input_datetime.futes_visszaerkezes',
  return_start: 'sensor.futes_hazaerkezes_inditas',
  away_auto: 'input_boolean.futes_automatikus_tavollet',
  /* the weekly plan is a built-in Home Assistant schedule helper: on means
     the comfort band, off means the night band */
  schedule: 'schedule.futes_komfort',
  /* segments: the day split into freely defined phases (comfort, comfort
     plus, night, ...). Each phase is a JSON definition in its own
     input_text (`segment_prefix` + id); the house logic switches between
     them on a clock time or on the phones' sleep focus. When `segment_active`
     exists, the rooms on the house plan follow it instead of `schedule`. */
  segment_active: 'input_text.futes_szakasz_aktiv',
  segment_log: 'input_text.futes_szakasz_naplo',
  segment_prefix: 'input_text.futes_szakasz_def_',
  segment_next: 'sensor.futes_kovetkezo_elofutes',
  segment_next_zone: 'sensor.futes_kovetkezo_elofutes_szakasz',
  sleep_focus: 'input_text.futes_alvas_fokuszok',
  zone_select: 'input_select.futes_zona',
  /* no sensible default: every house names its weather station differently */
  outside: null,
  outdoor_3day: null,
  /* how well the heat pump is doing right now, and what its heat costs;
     both are a household's own template sensors, so no default id */
  cop: null,
  heat_cost: null,
  inefficient: null,
};

/**
 * Per-room entities. `{prefix}` is the card's `prefix` option (`futes` by
 * default) and `{room}` the room key from the config - the card ships no room
 * names of its own, so a household's own room keys stay in its own config.
 */
export const ROOM_SUFFIXES = {
  temperature: ['sensor', 'homerseklet'],
  target: ['sensor', 'cel'],
  override: ['input_number', 'felulir'],
  override_until: ['input_datetime', 'felulir_vege'],
  source: ['input_select', 'forras'],
  active: ['sensor', 'aktiv'],
  window: ['sensor', 'ablak'],
  paused: ['binary_sensor', 'szunetel'],
  preheat: ['sensor', null], // sensor.<prefix>_elofutes_<room>, built separately
  frost: ['binary_sensor', 'fagyveszely'],
  /* the thermostat behind the room: an input_number the template climate
     entity publishes as its target */
  target_number: ['input_number', 'cel'],
  mode: ['input_select', 'uzemmod'],
  /* the room cannot keep up: the heat pump is running and the room is
     still more than a degree below its target */
  lagging: ['binary_sensor', 'elmarad'],
  suggestion: ['sensor', 'forras_javaslat'],
  suggestion_reason: ['sensor', 'forras_indoklas'],
  leading: ['sensor', 'mertado'],
  aggregation: ['input_select', 'aggregalas'],
  overshoot: ['binary_sensor', 'tulloves_korlat'],
};

/** House modes, in the order the segmented bar lists them. */
export const MODES = [
  { key: 'auto', icon: 'auto' },
  { key: 'csak_gaz', icon: 'heat' },
  { key: 'csak_klima', icon: 'ac' },
  { key: 'tavol', icon: 'away' },
  { key: 'fagyvedelem', icon: 'frost_guard' },
  { key: 'ki', icon: 'power' },
];

/** The modes in which the away settings (target, return time) apply. */
export const AWAY_MODES = ['tavol', 'fagyvedelem'];

/** The manual season choice (`input_select.klima_evszak`). */
export const SEASON_CHOICES = [
  { key: 'auto', icon: 'auto' },
  { key: 'futes', icon: 'heat' },
  { key: 'hutes', icon: 'snowflake' },
];

/** What the house is actually doing right now (`sensor.klima_evszak_aktiv`). */
export const SEASONS = ['futes', 'hutes', 'atmeneti'];

/** Heating source, with the icon and the accent role the stylesheet knows. */
export const SOURCES = {
  gaz: { icon: 'heat', accent: 'gas' },
  hibrid: { icon: 'manual', accent: 'hybrid' },
  klima: { icon: 'ac', accent: 'ac' },
  hutes: { icon: 'snowflake', accent: 'cool' },
  fagyvedelem: { icon: 'frost_guard', accent: 'frost' },
  ki: { icon: 'power', accent: 'idle' },
};

/** What is heating a given room right now (`sensor.<prefix>_<room>_aktiv`). */
export const ROOM_ACTIVE = {
  radiator: { icon: 'radiator', accent: 'gas' },
  klima_futes: { icon: 'ac', accent: 'ac' },
  klima_hutes: { icon: 'snowflake', accent: 'cool' },
  aeno: { icon: 'reheat', accent: 'gas' },
  nincs: { icon: 'power', accent: 'idle' },
};

/**
 * What the logic would use in a given room, per
 * `sensor.<prefix>_<room>_forras_javaslat`.
 *
 * This is the room's own answer and can differ from the house-wide source:
 * a bathroom with no heat pump is on gas while the rest of the house runs on
 * the heat pump, and a room with an open window is paused whatever the house
 * is doing.
 */
export const ROOM_SUGGESTION = {
  gaz: { icon: 'heat', accent: 'gas' },
  klima: { icon: 'ac', accent: 'ac' },
  hutes: { icon: 'snowflake', accent: 'cool' },
  aeno: { icon: 'reheat', accent: 'gas' },
  szunetel: { icon: 'window_open', accent: 'idle' },
  ki: { icon: 'power', accent: 'idle' },
};

/** Window states a room can report. */
export const WINDOW_STATES = {
  zarva: { icon: 'window_closed', warn: false },
  buko: { icon: 'window_open', warn: true },
  nyitva: { icon: 'window_open', warn: true },
};

/**
 * How warm the room feels, from `sensor.komfort_<kulcs>`.
 *
 * The state is a Hungarian word, optionally followed by ` · száraz` or
 * ` · párás`, so the first word decides the colour and the rest rides along
 * as written.
 */
export const COMFORT_LEVELS = {
  hideg: 'cold',
  huvos: 'cold',
  hűvös: 'cold',
  kellemes: 'good',
  meleg: 'warm',
  'tul meleg': 'hot',
  'túl meleg': 'hot',
};

/**
 * The heat-up / cool-down rates the logic learns, per source.
 *
 * A room only has helpers for the sources it actually owns - the bathroom
 * heats with an infrared panel and has no heat-pump rate at all - so a
 * missing entity means "not applicable", not "zero".
 */
export const LEARNED_SOURCES = ['klima', 'gaz', 'hutes', 'aeno', 'hibrid'];

/**
 * The predictive control the heating logic runs, as far as the card needs it
 * to explain itself.
 *
 * The logic looks half an hour ahead: `predicted = measured + trend × 0.5`,
 * with the trend clamped so a noisy derivative cannot swing the forecast.
 * Heating starts when the forecast falls below the target by more than the
 * lower band and stops when it rises above it by more than the upper one.
 * The infrared panel reacts faster, so it gets its own, tighter bands.
 */
export const PREDICT_HOURS = 0.5;
export const TREND_CLAMP = 1.5;
export const PREDICT_BANDS = {
  default: { start: -0.05, stop: 0.15, hardStop: null },
  aeno: { start: -0.1, stop: 0.1, hardStop: 0.3 },
};

/** The two zones the weekly schedule has today; eco and away come later. */
export const SCHEDULE_ZONES = ['komfort', 'ejszaka'];

/** The five zones of the weekly schedule, with the Netatmo-like colours. */
export const ZONES = [
  { key: 'komfort', icon: 'heat', colour: '#f5b301' },
  { key: 'komfort_plusz', icon: 'heat', colour: '#f07a1a' },
  { key: 'ejszaka', icon: 'night', colour: '#3f6fd8' },
  { key: 'eco', icon: 'leaf', colour: '#3d9970' },
  { key: 'tavol', icon: 'away', colour: '#9aa0a6' },
  { key: 'fagyvedelem', icon: 'frost_guard', colour: '#7fc6e8' },
];

export const ZONE_KEYS = ZONES.map((zone) => zone.key);

/** Colours for segments the household adds itself, in order of creation. */
export const SEGMENT_PALETTE = ['#9b59b6', '#16a085', '#e74c3c', '#2c82c9', '#c0a000', '#8e6e53'];

/** How a segment starts: at a clock time, when everyone is asleep, or on waking. */
export const SEGMENT_TYPES = ['ido', 'alszik', 'ebred'];

/** The per-room setpoint helpers a new segment gets, within these bounds. */
export const SEGMENT_TEMP_BOUNDS = {
  futes: { min: 7, max: 30 },
  hutes: { min: 16, max: 32 },
};

/** Monday first, as a Hungarian week is written. */
export const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

/** Zone setpoints move in half degrees, like the Netatmo app's own dial. */
export const TEMP_STEP = 0.5;
export const TEMP_MIN = 5;
export const TEMP_MAX = 30;

/**
 * Cooling is a summer-only business.
 *
 * In `auto` the logic itself only allows cooling between these two dates, so
 * a manual `hutes` outside them is a decision worth a second look rather than
 * something to let through on a mis-tap: the card asks first.
 */
export const COOLING_FROM = { month: 5, day: 1 };
export const COOLING_TO = { month: 9, day: 30 };

/**
 * The temperature difference the learned rates are quoted at.
 *
 * A room warms faster when it is mild outside, so a single "°C per hour"
 * means nothing without the difference it was measured at. The heating
 * logic normalises every learned rate to these, and the card says so rather
 * than letting the number look absolute.
 */
export const REFERENCE_DELTA = { futes: 15, hutes: 8 };

/** How far back the room card's temperature sparkline reaches. */
export const HISTORY_HOURS = 24;

/** A window open this long during heating is worth a line on the house card. */
export const WINDOW_WARN_MINUTES = 30;
