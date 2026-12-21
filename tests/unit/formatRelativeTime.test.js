import formatRelativeTime from '../../src/NotificationsPanel/formatRelativeTime';

const NOW = Date.parse('2026-06-15T12:00:00.000Z');
const secondsAgo = (seconds) => new Date(NOW - seconds * 1000).toISOString();

describe('formatRelativeTime', () => {
  it.each([
    [0, '0 seconds ago'],
    [1, '1 second ago'],
    [45, '45 seconds ago'],
    [60, '1 minute ago'],
    [5 * 60, '5 minutes ago'],
    [60 * 60, '1 hour ago'],
    [3 * 60 * 60, '3 hours ago'],
    [24 * 60 * 60, '1 day ago'],
    [3 * 24 * 60 * 60, '3 days ago'],
    [7 * 24 * 60 * 60, '1 week ago'],
    [28 * 24 * 60 * 60, '4 weeks ago'],
    [60 * 24 * 60 * 60, '2 months ago'],
    [400 * 24 * 60 * 60, '1 year ago'],
    [800 * 24 * 60 * 60, '2 years ago'],
  ])('formats %i seconds as "%s"', (seconds, expected) => {
    expect(formatRelativeTime(secondsAgo(seconds), NOW)).toBe(expected);
  });

  it('shows a timestamp slightly in the future as 0 seconds ago', () => {
    expect(formatRelativeTime(secondsAgo(-30), NOW)).toBe('0 seconds ago');
  });

  it('returns an empty string for an invalid date', () => {
    expect(formatRelativeTime('not a date', NOW)).toBe('');
    expect(formatRelativeTime(undefined, NOW)).toBe('');
  });
});
