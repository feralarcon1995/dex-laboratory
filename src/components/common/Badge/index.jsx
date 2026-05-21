import React from 'react';
import { StyledBadge } from './Badge.styles';

export const Badge = ({ type, size = 'md', children, ...props }) => {
  return (
    <StyledBadge
      $type={type}
      $size={size}
      whileHover={{ scale: 1.05 }}
      role="img"
      aria-label={`Tipo ${type}`}
      {...props}
    >
      {children || type}
    </StyledBadge>
  );
};

export default Badge;
