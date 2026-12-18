import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import NotificationsPanel from '../../src/NotificationsPanel';

const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const notifications = [
  { id: '1', unread: true, content: <b>First title</b>, timestamp: hoursAgo(2) },
  { id: '2', unread: false, content: <b>Second title</b>, timestamp: hoursAgo(30), image: <img alt="" src="x.png" /> },
];

const render = (props) =>
  renderToStaticMarkup(<NotificationsPanel markAsRead={() => {}} {...props} />);

describe('NotificationsPanel', () => {
  it('renders the heading, every notification and the mark all as read button', () => {
    const html = render({ notifications, heading: 'Alerts', markAllAsReadTitle: 'Read everything' });

    expect(html).toContain('Alerts');
    expect(html).toContain('First title');
    expect(html).toContain('Second title');
    expect(html).toContain('Read everything');
    expect(html).not.toMatch(/<button class="nc-button"[^>]*disabled/);
  });

  it('shows relative timestamps and the image of a notification', () => {
    const html = render({ notifications });

    expect(html).toContain('2 hours ago');
    expect(html).toContain('1 day ago');
    expect(html).toContain('<img alt="" src="x.png"/>');
  });

  it('marks only unread notifications as unread', () => {
    const html = render({ notifications });

    expect(html.match(/nc-notification--unread/g)).toHaveLength(1);
  });

  it('shows the empty state and disables the button when nothing is unread', () => {
    const html = render({
      notifications: [{ ...notifications[1] }],
      emptyTitle: 'All caught up',
      emptyMessage: 'Nothing new',
      emptyImage: <svg data-testid="empty-image" />,
    });

    expect(html).toContain('All caught up');
    expect(html).toContain('Nothing new');
    expect(html).toContain('data-testid="empty-image"');
    expect(html).not.toContain('Second title');
    expect(html).toMatch(/<button class="nc-button"[^>]*disabled/);
  });

  it('renders the empty state without notifications', () => {
    const html = render({});

    expect(html).toContain('You currently have no notifications');
    expect(html).toContain('Mark all as read');
  });
});
