import React from 'react';
import { Spinner } from '../Spinner';
import { StyledButton } from './Button.styles';

export const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  children,
  'aria-label': ariaLabel,
  ...props
}) => {
  if (variant === 'icon' && !ariaLabel) {
    console.warn('IconButton components MUST provide an "aria-label" for accessibility.');
  }

  return (
    <StyledButton
      $variant={variant}
      $size={size}
      disabled={disabled || loading}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.97 }}
      {...props}
    >
      {loading ? (
        <Spinner size="sm" color={variant === 'primary' || variant === 'danger' ? '#FFFFFF' : 'var(--color-text-primary)'} />
      ) : (
        children
      )}
    </StyledButton>
  );
};

export default Button;
