import React from 'react';
import { Container, LabelWrapper, Track, Fill } from './ProgressBar.styles';

export const ProgressBar = ({
  value = 0,
  color,
  label,
  showValue = false,
  height,
  ...props
}) => {
  const boundedValue = Math.max(0, Math.min(100, value));

  return (
    <Container
      role="progressbar"
      aria-valuenow={boundedValue}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label={label}
      {...props}
    >
      {(label || showValue) && (
        <LabelWrapper>
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(boundedValue)}%</span>}
        </LabelWrapper>
      )}
      <Track $height={height}>
        <Fill
          $color={color}
          initial={{ width: 0 }}
          animate={{ width: `${boundedValue}%` }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        />
      </Track>
    </Container>
  );
};

export default ProgressBar;
