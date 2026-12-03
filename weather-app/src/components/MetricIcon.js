import React from 'react';

const labels = { wind: 'Wind speed', humidity: 'Humidity' };

const MetricIcon = ({ metric, decorative = false }) => (
  <span
    className={`metric-icon metric-icon--${metric}`}
    role={decorative ? undefined : 'img'}
    aria-label={decorative ? undefined : labels[metric]}
    aria-hidden={decorative || undefined}
  />
);

export default MetricIcon;
