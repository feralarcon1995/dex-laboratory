import React from 'react';
import { StyledSkeleton, SkeletonCardWrapper, SkeletonDetailWrapper } from './Skeleton.styles';

export const Skeleton = ({
  width,
  height,
  borderRadius,
  variant = 'rect',
  ...props
}) => {
  if (variant === 'card') {
    return (
      <SkeletonCardWrapper role="status" aria-label="Cargando..." {...props}>
        <StyledSkeleton $width="100%" $height="60%" $borderRadius="var(--radii-lg)" aria-hidden="true" />
        <StyledSkeleton $width="30%" $height="16px" aria-hidden="true" />
        <StyledSkeleton $width="60%" $height="24px" aria-hidden="true" />
        <div style={{ display: 'flex', gap: '8px', width: '100%', justifyContent: 'center' }}>
          <StyledSkeleton $width="40px" $height="20px" $borderRadius="var(--radii-full)" aria-hidden="true" />
          <StyledSkeleton $width="40px" $height="20px" $borderRadius="var(--radii-full)" aria-hidden="true" />
        </div>
      </SkeletonCardWrapper>
    );
  }

  if (variant === 'detail') {
    return (
      <SkeletonDetailWrapper role="status" aria-label="Cargando..." {...props}>
        <div>
          <StyledSkeleton $width="100%" $height="300px" $borderRadius="var(--radii-xl)" aria-hidden="true" />
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px', justifyContent: 'center' }}>
            <StyledSkeleton $width="60px" $height="60px" $borderRadius="var(--radii-md)" aria-hidden="true" />
            <StyledSkeleton $width="60px" $height="60px" $borderRadius="var(--radii-md)" aria-hidden="true" />
            <StyledSkeleton $width="60px" $height="60px" $borderRadius="var(--radii-md)" aria-hidden="true" />
          </div>
        </div>
        <div>
          <StyledSkeleton $width="40%" $height="32px" aria-hidden="true" style={{ marginBottom: '16px' }} />
          <StyledSkeleton $width="80%" $height="20px" aria-hidden="true" style={{ marginBottom: '24px' }} />
          <StyledSkeleton $width="100%" $height="150px" aria-hidden="true" style={{ marginBottom: '24px' }} />
          <StyledSkeleton $width="100%" $height="200px" aria-hidden="true" />
        </div>
      </SkeletonDetailWrapper>
    );
  }

  let finalWidth = width;
  let finalHeight = height;
  let finalRadius = borderRadius;

  if (variant === 'circle') {
    finalWidth = width || '50px';
    finalHeight = height || '50px';
    finalRadius = '50%';
  } else if (variant === 'text') {
    finalWidth = width || '100px';
    finalHeight = height || '16px';
    finalRadius = '4px';
  }

  return (
    <StyledSkeleton
      $width={finalWidth}
      $height={finalHeight}
      $borderRadius={finalRadius}
      role="status"
      aria-label="Cargando..."
      aria-hidden="true"
      {...props}
    />
  );
};

export default Skeleton;
