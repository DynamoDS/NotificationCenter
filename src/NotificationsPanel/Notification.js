import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import formatRelativeTime from './formatRelativeTime';

const COLLAPSE_DURATION_MS = 300;

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M13.4 3.4l-.8-.8L8 7.3 3.4 2.6l-.8.8L7.3 8l-4.7 4.6.8.8L8 8.7l4.6 4.7.8-.8L8.7 8l4.7-4.6z" />
  </svg>
);

/**
 * A single notification. Dismissing it collapses the row and calls `onDismiss`.
 */
export default function Notification({
  content,
  dismissButtonTitle = 'Dismiss featured notification',
  image,
  onDismiss,
  timestamp,
  unread,
}) {
  // 'visible' -> 'collapsing' (height and opacity animate to 0) -> 'hidden'
  const [phase, setPhase] = useState('visible');
  const [height, setHeight] = useState('');
  const rootRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleDismiss = () => {
    // The height is set explicitly first so that it can be transitioned to 0.
    setHeight(`${rootRef.current.clientHeight}px`);
    window.requestAnimationFrame(() => {
      setHeight('');
      setPhase('collapsing');
      timeoutRef.current = setTimeout(() => setPhase('hidden'), COLLAPSE_DURATION_MS);
    });
    if (onDismiss) onDismiss();
  };

  const classNames = ['nc-notification'];
  if (unread) classNames.push('nc-notification--unread');
  if (phase === 'collapsing') classNames.push('nc-notification--collapsing');
  if (phase === 'hidden') classNames.push('nc-notification--hidden');

  return (
    <div className={classNames.join(' ')} ref={rootRef} role="listitem" style={height ? { height } : undefined}>
      <div className="nc-notification__content">
        {image ? <div className="nc-notification__image">{image}</div> : null}
        <div className="nc-notification__text">
          <div className="nc-notification__body">{content}</div>
          {timestamp ? <div className="nc-notification__timestamp">{formatRelativeTime(timestamp)}</div> : null}
          <div className="nc-notification__dismiss">
            <button className="nc-icon-button" type="button" onClick={handleDismiss} title={dismissButtonTitle}>
              <CloseIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Notification.propTypes = {
  /** The notification body */
  content: PropTypes.node,
  /** Title attribute of the dismiss button */
  dismissButtonTitle: PropTypes.string,
  /** An image displayed to the left of the text */
  image: PropTypes.node,
  /** Called when the user dismisses the notification */
  onDismiss: PropTypes.func,
  /** ISO 8601 creation date, displayed as a relative time */
  timestamp: PropTypes.string,
  /** Unread notifications get a colored left border */
  unread: PropTypes.bool,
};
