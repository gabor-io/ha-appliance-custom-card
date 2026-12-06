/**
 * Entity discovery for the Electrolux integration (TTLucian/ha-electrolux).
 *
 * Up to version 3 the integration named every entity of a dishwasher
 * consistently in English, so the card only needed the common object-id
 * prefix, e.g. `aeg_gi8200x5tn`. Version 4 renamed the integration's domain
 * to `electrolux_custom`, which made Home Assistant create every entity
 * afresh - and a new entity takes its object id from its *translated* name
 * with the device's name in front, so the same sensor is now
 * `sensor.kitchen_aeg_gi8200x5tn_keszulek_allapota` in a Hungarian house.
 *
 * Nothing in that id can be derived from here, so the card falls back to the
 * registry's `translation_key`, which is the integration's own name for the
 * entity and changes with neither language nor device name. Both paths are
 * kept: the prefix for installs still on version 3, the keys for 4 and up.
 */

import {
  deviceOf,
  fillFromDevice,
  fillFromTranslationKeys,
  findPrefix,
  listDevices,
  listDevicesByKey,
  resolveByPrefix,
} from '../shared/entities.js';

export { normaliseKey, isUnavailable } from '../shared/entities.js';

/** The entity that identifies an Electrolux appliance, by object id. */
const ANCHOR = { domain: 'sensor', suffix: 'appliance_state', key: 'appliance_state' };

/**
 * The same anchor, by the registry's translation key.
 *
 * From version 4 the integration's domain is `electrolux_custom`, which made
 * Home Assistant create every entity anew - with an object id built from the
 * *translated* name and the device's own name
 * (`sensor.kitchen_aeg_gi8200x5tn_keszulek_allapota` where it used to be
 * `sensor.aeg_gi8200x5tn_appliance_state`). Nothing about that id can be
 * guessed from here, so the card matches the integration's own key instead.
 */
const KEY_ANCHOR = { domain: 'sensor', key: 'appliancestate' };

/** suffix of the entity object id, per logical key */
export const ENTITY_SUFFIXES = {
  appliance_state: ['sensor', 'appliance_state'],
  cycle_phase: ['sensor', 'cycle_phase'],
  time_to_end: ['sensor', 'time_to_end'],
  alerts: ['sensor', 'alerts'],
  eco_score: ['sensor', 'eco_score'],
  energy_score: ['sensor', 'energy_score'],
  water_score: ['sensor', 'water_score'],
  total_cycle_counter: ['sensor', 'total_cycle_counter'],
  remote_control: ['sensor', 'remote_control'],
  link_quality: ['sensor', 'network_interface_link_quality_indicator'],
  door_state: ['binary_sensor', 'door_state'],
  /* the consumables: the integration reports these both in the `alerts`
     sensor and as binary sensors of their own, and which of the two a given
     appliance fills in varies - so the card reads both and de-duplicates */
  salt_missing: ['binary_sensor', 'salt_missing'],
  rinse_aid_low: ['binary_sensor', 'rinse_aid_low'],
  connectivity: ['binary_sensor', 'connectivity_state'],
  eco_mode: ['binary_sensor', 'miscellaneous_state_eco_mode'],
  program: ['select', 'program_uid'],
  water_hardness: ['select', 'water_hardness'],
  display_light: ['select', 'display_light'],
  display_on_floor: ['select', 'display_on_floor'],
  end_of_cycle_sound: ['select', 'end_of_cycle_sound'],
  key_tone: ['switch', 'key_tone'],
  start_time: ['number', 'start_time'],
  rinse_aid_level: ['number', 'rinse_aid_level'],
  cmd_on: ['button', 'execute_command_on'],
  cmd_off: ['button', 'execute_command_off'],
  cmd_start: ['button', 'execute_command_start'],
  cmd_pause: ['button', 'execute_command_pause'],
  cmd_resume: ['button', 'execute_command_resume'],
  cmd_stopreset: ['button', 'execute_command_stopreset'],
};

/**
 * The same entities by `translation_key`, as the integration names them.
 *
 * Taken from the integration's own `strings.json`, so they hold in every
 * language and whatever the appliance is called.
 */
export const ENTITY_KEYS = {
  appliance_state: ['sensor', 'appliancestate'],
  cycle_phase: ['sensor', 'cyclephase'],
  time_to_end: ['sensor', 'timetoend'],
  alerts: ['sensor', 'alerts'],
  eco_score: ['sensor', 'ecoscore'],
  energy_score: ['sensor', 'energyscore'],
  water_score: ['sensor', 'waterscore'],
  total_cycle_counter: ['sensor', 'totalcyclecounter'],
  remote_control: ['sensor', 'remotecontrol'],
  link_quality: ['sensor', 'linkqualityindicator'],
  door_state: ['binary_sensor', 'doorstate'],
  salt_missing: ['binary_sensor', 'dish_alarm_salt_missing'],
  rinse_aid_low: ['binary_sensor', 'dish_alarm_rinse_aid_low'],
  connectivity: ['binary_sensor', 'connectivitystate'],
  eco_mode: ['binary_sensor', 'ecomode'],
  program: ['select', 'programuid'],
  water_hardness: ['select', 'waterhardness'],
  display_light: ['select', 'displaylight'],
  /* no translation key of its own: its object id stayed English, so the
     suffix match above is what finds it */
  display_on_floor: null,
  end_of_cycle_sound: ['select', 'endofcyclesound'],
  key_tone: ['switch', 'keytone'],
  start_time: ['number', 'starttime'],
  rinse_aid_level: ['number', 'rinseaidlevel'],
  cmd_on: ['button', 'executecommand_on'],
  cmd_off: ['button', 'executecommand_off'],
  cmd_start: ['button', 'executecommand_start'],
  cmd_pause: ['button', 'executecommand_pause'],
  cmd_resume: ['button', 'executecommand_resume'],
  cmd_stopreset: ['button', 'executecommand_stopreset'],
};

/** The wash options, by object-id suffix and by translation key. */
const OPTION_KEYS = {
  xtra_dry_option: 'xtradryoption',
  extra_power_option: 'extrapoweroption',
  extra_silent_option: 'extrasilentoption',
  glass_care_option: 'glasscareoption',
  sanitize_option: 'sanitizeoption',
  spray_zone_option: 'sprayzoneoption',
  zone_clean_option: 'zonecleanoption',
  one_rack_option: 'onerackoption',
  auto_door_opener: 'autodooropener',
};

const OPTION_SUFFIXES = [
  'xtra_dry_option',
  'extra_power_option',
  'extra_silent_option',
  'glass_care_option',
  'sanitize_option',
  'spray_zone_option',
  'zone_clean_option',
  'one_rack_option',
  'auto_door_opener',
];

export function resolvePrefix(hass, config) {
  return findPrefix(hass, config, ANCHOR);
}

/** The appliance's device, when no entity could be recognised by name. */
function deviceByKey(hass) {
  const devices = listDevicesByKey(hass, KEY_ANCHOR);
  return devices.length === 1 ? devices[0].id : null;
}

export function resolveEntities(hass, config) {
  const prefix = resolvePrefix(hass, config);
  const map = resolveByPrefix(hass, config, ENTITY_SUFFIXES, prefix);

  /* anything whose object id does not follow the prefix - see
     `fillFromDevice` - is picked up from the device instead. With the
     integration's version 4 naming nothing matches by object id at all, so
     the device has to be found by the translation key before the registry
     can be asked for the rest. */
  const deviceId = config?.device || deviceOf(hass, Object.values(map)) || deviceByKey(hass);
  fillFromDevice(hass, map, ENTITY_SUFFIXES, deviceId);
  fillFromTranslationKeys(hass, map, ENTITY_KEYS, deviceId);
  map.device = deviceId || null;

  // wash options live on switches that follow the same naming scheme
  map.options = {};
  if (prefix) {
    for (const suffix of OPTION_SUFFIXES) {
      const id = `switch.${prefix}_${suffix}`;
      if (hass?.states?.[id]) map.options[suffix] = id;
    }
  }
  /* and the same options by key, for the installs where the names say
     nothing - keyed by the card's own suffix so the view code is unchanged */
  if (deviceId) {
    const byKey = {};
    for (const [suffix, key] of Object.entries(OPTION_KEYS)) {
      if (map.options[suffix]) continue;
      byKey[suffix] = ['switch', key];
    }
    fillFromTranslationKeys(hass, map.options, byKey, deviceId);
  }
  map.prefix = prefix;
  return map;
}

/** Lists the Electrolux dishwasher devices, for the visual editor. */
export function listDishwasherDevices(hass) {
  const byName = listDevices(hass, ANCHOR);
  const seen = new Set(byName.map((device) => device.id));
  /* version 4 appliances answer to neither the old object id nor the old
     integration domain, so the picker would be empty without this */
  return [...byName, ...listDevicesByKey(hass, KEY_ANCHOR).filter((d) => !seen.has(d.id))];
}
