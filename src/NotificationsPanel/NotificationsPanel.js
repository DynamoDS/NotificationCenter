/*
 * Notifications panel: a heading, a scrollable list of notifications and a
 * "Mark all as read" button.
 *
 * This is a plain React implementation of the NotificationsPanel that used to
 * come from @dynamods/notifications-panel (DynamoDS/hig, a fork of Autodesk/hig,
 * Apache-2.0, Copyright Autodesk, Inc.). See NOTICE.
 */
import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import Notification from './Notification';
import './NotificationsPanel.css';

// Space kept free below the list: 50px from the design spec plus the 30px
// heading, minus the 24px footer.
const BOTTOM_SPACING = 56;

const isUnread = (notification) => notification.unread === true;

export default function NotificationsPanel({
  emptyImage,
  emptyMessage = 'You currently have no notifications',
  emptyTitle,
  heading = 'Notifications',
  markAllAsReadTitle = 'Mark all as read',
  markAsRead,
  notifications = [],
  onNotificationChanged,
}) {
  const [listMaxHeight, setListMaxHeight] = useState('');
  const listWrapperRef = useRef(null);

  // Keeps the list from growing past the bottom of the window.
  useEffect(() => {
    const updateMaxHeight = () => {
      const { top } = listWrapperRef.current.getBoundingClientRect();
      setListMaxHeight(`${window.innerHeight - BOTTOM_SPACING - top}px`);
    };

    updateMaxHeight();
    window.addEventListener('resize', updateMaxHeight);
    return () => window.removeEventListener('resize', updateMaxHeight);
  }, []);

  // Lets the host re-measure the popup after the list changed.
  useEffect(() => {
    if (onNotificationChanged) onNotificationChanged();
  }, [notifications]);

  const unreadNotifications = notifications.filter(isUnread);
  const unreadCount = unreadNotifications.length;

  const markAllAsRead = () => markAsRead(unreadNotifications.map(({ id }) => id));

  return (
    <div className="nc-panel">
      <div className="nc-panel__inner">
        <header className="nc-panel__heading">{heading}</header>
        <section className="nc-panel__list-wrapper" ref={listWrapperRef} style={{ maxHeight: listMaxHeight }}>
          <div role="list">
            {unreadCount > 0 ? (
              notifications.map((notification) => (
                <Notification
                  key={notification.id}
                  content={notification.content}
                  image={notification.image}
                  onDismiss={() => markAsRead(notification.id)}
                  timestamp={notification.timestamp}
                  unread={notification.unread}
                />
              ))
            ) : (
              <div className="nc-empty-state">
                {emptyImage}
                <h3 className="nc-empty-state__title">{emptyTitle}</h3>
                <p className="nc-empty-state__message">{emptyMessage}</p>
              </div>
            )}
          </div>
        </section>
        <footer className="nc-panel__footer">
          <button className="nc-button" type="button" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <span>{markAllAsReadTitle}</span>
          </button>
        </footer>
      </div>
    </div>
  );
}

NotificationsPanel.propTypes = {
  /** Image shown above the text when there are no unread notifications */
  emptyImage: PropTypes.node,
  /** Text shown below the title when there are no unread notifications */
  emptyMessage: PropTypes.string,
  /** Title shown when there are no unread notifications */
  emptyTitle: PropTypes.string,
  /** Panel heading */
  heading: PropTypes.string,
  /** Label of the "Mark all as read" button */
  markAllAsReadTitle: PropTypes.string,
  /** Called with a notification id, or an array of ids, when they are read or dismissed */
  markAsRead: PropTypes.func.isRequired,
  /** The notifications: { id, unread, content, image, timestamp } */
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      content: PropTypes.node,
      image: PropTypes.node,
      timestamp: PropTypes.string,
      unread: PropTypes.bool,
    })
  ),
  /** Called after the notifications changed */
  onNotificationChanged: PropTypes.func,
};
