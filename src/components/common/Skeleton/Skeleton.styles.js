import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: 200px 0;
  }
`;

export const StyledSkeleton = styled.div`
  background: linear-gradient(90deg, #EEF1F5 25%, #E5E7EB 50%, #EEF1F5 75%);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite linear;
  width: ${({ $width }) => $width || '100%'};
  height: ${({ $height }) => $height || '20px'};
  border-radius: ${({ $borderRadius }) => $borderRadius || 'var(--radii-md)'};
  display: inline-block;
`;

export const SkeletonCardWrapper = styled.div`
  background-color: var(--color-surface);
  border-radius: var(--radii-lg);
  padding: 16px;
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  width: 100%;
  aspect-ratio: 1 / 1.25;
`;

export const SkeletonDetailWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;
