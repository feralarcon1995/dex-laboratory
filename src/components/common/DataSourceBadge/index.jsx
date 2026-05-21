import React from 'react';
import { Badge } from './DataSourceBadge.styles';

const STATE_COPY = {
  loading: 'Loading data',
  cached: 'Cached data',
  refreshing: 'Refreshing data',
  fresh: 'Fresh data'
};

export const DataSourceBadge = ({ state = 'loading', isOnline = true, label, ...props }) => {
  const effectiveLabel = label || (!isOnline ? 'Cached data' : STATE_COPY[state] || STATE_COPY.loading);

  return (
    <Badge $state={state} aria-label={effectiveLabel} {...props}>
      <span className="dot" />
      <span>{effectiveLabel}</span>
    </Badge>
  );
};

export default DataSourceBadge;