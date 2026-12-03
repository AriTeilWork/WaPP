import React, { useState } from 'react';

const labels = { wind: 'Wind speed', humidity: 'Humidity' };

const MetricIcon = ({ metric, decorative = false }) => {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return decorative ? null : (
      <abbr className="metric-fallback" title={labels[metric]}>
        {metric === 'wind' ? 'Wind' : 'RH'}
      </abbr>
    );
  }

  return (
    <img
      src={`https://img.icons8.com/ios/50/000000/${metric}.png`}
      alt={decorative ? '' : labels[metric]}
      onError={() => setUnavailable(true)}
    />
  );
};

export default MetricIcon;
