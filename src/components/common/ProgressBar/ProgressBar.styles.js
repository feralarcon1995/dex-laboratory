import styled from 'styled-components';
import { motion } from 'framer-motion';

export const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const LabelWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
`;

export const Track = styled.div`
  width: 100%;
  height: ${({ $height }) => $height || '8px'};
  background-color: var(--color-surface-2);
  border-radius: var(--radii-full);
  overflow: hidden;
  position: relative;
`;

export const Fill = styled(motion.div)`
  height: 100%;
  border-radius: var(--radii-full);
  background-color: ${({ $color }) => $color || 'var(--color-primary)'};
`;
