/**
 * Location privacy. Activities carry GPS coordinates, and the start point is
 * often the owner's home. Unless INCLUDE_LOCATION is "true", coordinates are
 * removed before any tool sees the data. Place names (`locationName`) stay.
 */

const WHOLE_KEY = /^(lat|lon|lng|long|latitude|longitude)$/i;
/** Case-sensitive, so `startLatitude` and `necLat` match but `flat` does not. */
const KEY_SUFFIX = /(Lat|Lon|Lng|Long|Latitude|Longitude)$/;

export function isCoordinateKey(key: string): boolean {
  return WHOLE_KEY.test(key) || KEY_SUFFIX.test(key) || /polyline/i.test(key);
}

/** A copy of `value` without coordinate fields, at any depth. */
export function withoutLocation<T>(value: T): T {
  if (Array.isArray(value)) return value.map((item) => withoutLocation(item)) as T;
  if (value === null || typeof value !== "object" || value instanceof Date || ArrayBuffer.isView(value)) return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !isCoordinateKey(key))
      .map(([key, item]) => [key, withoutLocation(item)]),
  ) as T;
}
