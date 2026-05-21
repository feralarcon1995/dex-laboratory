import styled from 'styled-components';
import { motion } from 'framer-motion';
import { getTypeGradient } from '../../../../utils/typeColors';

export const DetailWrapper = styled(motion.div)`
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  box-shadow: var(--shadows-lg);
  overflow: hidden;
  width: 100%;
`;

export const DetailHeader = styled.div`
  background: ${({ $types }) => getTypeGradient($types)};
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  color: var(--color-text-primary);
`;

export const IdLabel = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  letter-spacing: 0.1em;
  opacity: 0.8;
  margin-bottom: 4px;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 850;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin-bottom: 12px;
  line-height: 1;
  
  @media (min-width: 768px) {
    font-size: 3.5rem;
  }
`;

export const TypesWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-bottom: 8px;
`;

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  padding: 32px 24px;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1.2fr;
    gap: 40px;
  }
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

export const DetailSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SectionTitle = styled.h2`
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  font-size: 1.4rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-primary);
  border-bottom: 2px solid var(--color-border);
  padding-bottom: 6px;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  background: var(--color-surface-2);
  padding: 16px;
  border-radius: var(--radii-lg);
  border: 1px solid var(--color-border);
`;

export const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
`;

export const MetricLabel = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 0.9rem;
  text-transform: uppercase;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
`;

export const MetricValue = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 850;
  font-size: 1.5rem;
  color: var(--color-text-primary);
`;

export const DescriptionBlock = styled.p`
  color: var(--color-text-secondary);
  font-size: 1rem;
  line-height: 1.6;
  background: var(--color-surface-2);
  padding: 18px;
  border-radius: var(--radii-lg);
  border-left: 4px solid var(--color-primary);
  font-style: italic;
`;

export const AbilitiesWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const AbilityBadge = styled.div`
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-weight: 600;
  font-size: 0.9rem;
  padding: 6px 14px;
  border-radius: var(--radii-md);
  display: flex;
  align-items: center;
  gap: 6px;

  &.hidden {
    border-color: var(--color-accent-gold);
    background: rgba(246, 201, 14, 0.05);
  }
`;

export const ActionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  margin-top: auto;
`;
