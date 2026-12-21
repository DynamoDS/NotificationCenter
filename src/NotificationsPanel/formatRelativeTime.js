/*
 * Relative time formatting ("3 days ago").
 *
 * Replaces the Timestamp component from @hig/timestamp (Apache-2.0,
 * Copyright Autodesk, Inc.). The thresholds and rounding match the original so
 * the text shown to users does not change. See NOTICE.
 */

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = DAY * (365 / 12);
const YEAR = DAY * 365;

// [exclusive upper bound in seconds, size of one unit in seconds, unit name]
const UNITS = [
  [MINUTE, 1, 'second'],
  [HOUR, MINUTE, 'minute'],
  [DAY, HOUR, 'hour'],
  [WEEK, DAY, 'day'],
  [MONTH, WEEK, 'week'],
  [DAY * 30 * 12, MONTH, 'month'],
  [Infinity, YEAR, 'year'],
];

/**
 * @param {string} timestamp ISO 8601 date string
 * @param {number} [now] Current time in milliseconds, injectable for tests
 * @returns {string} For example "1 hour ago", or an empty string for an invalid date
 */
export default function formatRelativeTime(timestamp, now = Date.now()) {
  const created = Date.parse(timestamp);
  if (Number.isNaN(created)) return '';

  // A timestamp slightly in the future (clock skew) is shown as "0 seconds ago"
  const elapsed = Math.max(0, (now - created) / 1000);
  const [, size, name] = UNITS.find(([limit]) => elapsed < limit);
  const distance = Math.round(elapsed / size);

  return `${distance} ${distance === 1 ? name : `${name}s`} ago`;
}
