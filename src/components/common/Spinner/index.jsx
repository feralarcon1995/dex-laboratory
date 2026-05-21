import React from 'react';
import { motion } from 'framer-motion';
import { StyledSpinner, FullPageWrapper } from './Spinner.styles';

export const Spinner = ({
  size = 'md',
  color,
  label = 'Cargando...',
  fullPage = false,
  ...props
}) => {
  const spinnerElement = (
    <StyledSpinner $size={size} $color={color} role="status" aria-label={label} {...props}>
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        viewBox="0 0 50 50"
      >
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="90, 150"
          strokeDashoffset="0"
        />
      </motion.svg>
    </StyledSpinner>
  );

  if (fullPage) {
    return <FullPageWrapper>{spinnerElement}</FullPageWrapper>;
  }

  return spinnerElement;
};

export default Spinner;
