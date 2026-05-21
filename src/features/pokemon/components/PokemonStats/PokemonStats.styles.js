import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StatsContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
`;

export const StatRow = styled(motion.div)`
  display: grid;
  grid-template-columns: 85px 40px 1fr;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

export const StatName = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  letter-spacing: 0.03em;
`;

export const StatValue = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--color-text-primary);
  text-align: right;
`;

export const TotalContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: 85px 40px 1fr;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin-top: 8px;
  padding-top: 14px;
  border-top: 1px dashed var(--color-border);
`;

export const TotalLabel = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  font-size: 1.1rem;
  color: var(--color-text-primary);
  letter-spacing: 0.05em;
`;

export const TotalValue = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 850;
  font-size: 1.35rem;
  color: var(--color-primary);
  text-align: right;
`;

export const TotalBarTrack = styled.div`
  height: 8px;
  background: var(--color-surface-2);
  border-radius: var(--radii-full);
  width: 100%;
  overflow: hidden;
`;

export const TotalBarFill = styled(motion.div)`
  height: 100%;
  background: var(--color-primary);
  width: 100%;
`;
