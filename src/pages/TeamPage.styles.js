import styled from 'styled-components';
import { motion } from 'framer-motion';

export const PageContainer = styled(motion.div)`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const ControlHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: var(--color-surface-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  padding: 24px;
  box-shadow: var(--shadow-sm);

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

export const TeamInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ActiveTeamTitle = styled.h1`
  font-family: 'Sora', sans-serif;
  font-size: 2.25rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0;
  letter-spacing: 0.03em;
`;

export const TeamActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`;

export const StyledSelect = styled.select`
  padding: 10px 16px;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-md);
  color: var(--color-text-primary);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
  transition: border-color var(--transitions-fast);

  &:focus {
    border-color: var(--color-primary);
  }
`;

export const CapacityContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;

  @media (min-width: 768px) {
    width: 200px;
  }
`;

export const CapacityLabel = styled.div`
  display: flex;
  justify-content: space-between;
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  letter-spacing: 0.05em;
`;

export const CapacityBar = styled.div`
  height: 6px;
  background: var(--color-surface-2);
  border-radius: var(--radii-full);
  overflow: hidden;
  position: relative;
`;

export const CapacityProgress = styled.div`
  height: 100%;
  background: ${({ $count }) => ($count >= 6 ? 'var(--color-primary)' : 'var(--color-success)')};
  width: ${({ $count }) => ($count / 6) * 100}%;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), background var(--transitions-fast);
`;

export const ContentLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: 2fr 1fr;
  }
`;

export const GridSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const PanelSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SectionTitle = styled.h2`
  font-family: 'Sora', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0;
  letter-spacing: 0.03em;
`;
