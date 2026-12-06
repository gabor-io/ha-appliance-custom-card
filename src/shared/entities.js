/**
 * Entity discovery helpers.
 *
 * Both integrations name a device's entities consistently, so a card only needs
 * the common object-id prefix (e.g. `aeg_gi8200x5tn`). The prefix comes from the
 * configured device, from an explicit `prefix` option, or from the one entity
 * that is unique to the appliance type (the "anchor").
 */

/** Uppercase, underscore-separated key used to compare enum-ish states. */
export function normaliseKey(value) {
  if (value === undefined || value === null) return '';
  return String(value).toUpperCase().replace(/[\s\-.]+/g, '_').replace(/_+/g, '_');
}

export function isUnavailable(stateObj) {
  return !stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown';
}

function commonPrefix(ids) {
  if (!ids.length) return null;
  let prefix = ids[0];
  for (const id of ids.slice(1)) {
    let i = 0;
    while (i < prefix.length && i < id.length && prefix[i] === id[i]) i += 1;
    prefix = prefix.slice(0, i);
  }
  return prefix.replace(/_+$/, '') || null;
}

/**
 * Finds the object-id prefix of the appliance.
 *
 * @param {object} anchor `{ domain, suffix }` of the entity that identifies the
 *   appliance type, e.g. `{ domain: 'sensor', suffix: 'appliance_state' }`.
 */
export function findPrefix(hass, config, anchor) {
  if (config?.prefix) return config.prefix;

  const anchorRe = new RegExp(`^${anchor.domain}\\..+_${anchor.suffix}$`);
  const strip = (entityId) =>
    entityId.replace(new RegExp(`^${anchor.domain}\\.`), '').replace(new RegExp(`_${anchor.suffix}$`), '');

  if (config?.device && hass?.entities) {
    const entry = Object.values(hass.entities).find(
      (item) => item.device_id === config.device && anchorRe.test(item.entity_id),
    );
    if (entry) return strip(entry.entity_id);
    const ids = Object.values(hass.entities)
      .filter((item) => item.device_id === config.device)
      .map((item) => item.entity_id.split('.')[1]);
    if (ids.length) return commonPrefix(ids);
  }

  const override = config?.entities?.[anchor.key];
  if (override) return strip(override);

  const candidates = Object.keys(hass?.states || {}).filter((id) => anchorRe.test(id));
  return candidates.length === 1 ? strip(candidates[0]) : null;
}

/**
 * Fills in whatever the prefix could not find, from the entity registry.
 *
 * The prefix assumes every entity of an appliance shares one object-id stem,
 * and that holds for most of them - but not all. Home Assistant builds an
 * object id from the entity's name at the moment it is first seen, so an
 * entity added later, or renamed once, can end up under a different stem
 * entirely (`binary_sensor.kitchen_salt_missing` next to
 * `sensor.aeg_gi8200x5tn_appliance_state`). The device registry does not
 * care what anything is called, so it finds those too.
 *
 * Only gaps are filled: an explicit override and a prefix hit both win, so
 * this can add an entity but never move one.
 */
export function fillFromDevice(hass, map, suffixes, deviceId) {
  if (!deviceId || !hass?.entities) return map;
  for (const [key, suffix] of Object.entries(suffixes)) {
    if (map[key] || !suffix) continue;
    const [domain, tail] = suffix;
    const entry = Object.values(hass.entities).find(
      (item) =>
        item.device_id === deviceId &&
        item.entity_id.startsWith(`${domain}.`) &&
        item.entity_id.endsWith(`_${tail}`) &&
        hass.states?.[item.entity_id],
    );
    if (entry) map[key] = entry.entity_id;
  }
  return map;
}

/**
 * Fills in gaps from the entity registry's translation keys.
 *
 * An object id is built once, from the entity's *translated* name, and then
 * frozen - so it says what language the household runs in and what the
 * device was called that day, not what the entity is. When an integration
 * renames its domain (`electrolux` to `electrolux_custom`) every entity is
 * created afresh, and a card that recognises entities by their English
 * object id suddenly recognises none of them.
 *
 * The registry's `translation_key` is the integration's own name for the
 * thing and changes with neither language nor device name, so it survives
 * both. Home Assistant sends it to the frontend as part of the display
 * entry (`"tk"` in `DISPLAY_DICT_OPTIONAL`), alongside the device id.
 *
 * Only gaps are filled, as with `fillFromDevice`: an override or an earlier
 * hit always wins.
 */
export function fillFromTranslationKeys(hass, map, keys, deviceId) {
  if (!deviceId || !hass?.entities) return map;

  const found = new Map();
  for (const item of Object.values(hass.entities)) {
    if (item.device_id !== deviceId || !item.translation_key) continue;
    found.set(`${item.entity_id.split('.')[0]}.${item.translation_key}`, item.entity_id);
  }

  for (const [key, spec] of Object.entries(keys)) {
    if (map[key] || !spec) continue;
    const id = found.get(`${spec[0]}.${spec[1]}`);
    if (id && hass.states?.[id]) map[key] = id;
  }
  return map;
}

/** The devices that own an entity with this translation key, for the editors. */
export function listDevicesByKey(hass, anchor) {
  if (!hass?.entities || !hass?.devices) return [];
  const devices = new Map();
  for (const entry of Object.values(hass.entities)) {
    if (!entry.device_id || entry.translation_key !== anchor.key) continue;
    if (!entry.entity_id.startsWith(`${anchor.domain}.`)) continue;
    const device = hass.devices[entry.device_id];
    if (!device) continue;
    devices.set(entry.device_id, device.name_by_user || device.name || entry.device_id);
  }
  return [...devices.entries()].map(([id, name]) => ({ id, name }));
}

/** The device an appliance's entities belong to, from any one of them. */
export function deviceOf(hass, entityIds) {
  for (const entityId of entityIds) {
    const deviceId = hass?.entities?.[entityId]?.device_id;
    if (deviceId) return deviceId;
  }
  return null;
}

/**
 * Maps logical keys to entity ids. Explicit overrides win; resolved ids are kept
 * only when the entity exists in the state machine.
 */
export function resolveByPrefix(hass, config, suffixes, prefix) {
  const overrides = config?.entities || {};
  const map = {};
  for (const key of new Set([...Object.keys(suffixes), ...Object.keys(overrides)])) {
    const override = overrides[key];
    if (override) {
      map[key] = override;
      continue;
    }
    const suffix = suffixes[key];
    if (!suffix || !prefix) continue;
    const candidate = `${suffix[0]}.${prefix}_${suffix[1]}`;
    if (hass?.states?.[candidate]) map[key] = candidate;
  }
  return map;
}

/** Lists the devices that own an anchor entity, for the visual editors. */
export function listDevices(hass, anchor) {
  if (!hass?.entities || !hass?.devices) return [];
  const anchorRe = new RegExp(`^${anchor.domain}\\..+_${anchor.suffix}$`);
  const devices = new Map();
  for (const entry of Object.values(hass.entities)) {
    if (!entry.device_id || !anchorRe.test(entry.entity_id)) continue;
    const device = hass.devices[entry.device_id];
    if (!device) continue;
    devices.set(entry.device_id, device.name_by_user || device.name || entry.device_id);
  }
  return [...devices.entries()].map(([id, name]) => ({ id, name }));
}
