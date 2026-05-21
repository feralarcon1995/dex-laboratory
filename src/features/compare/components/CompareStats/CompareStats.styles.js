import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StatsContainer = styled(motion.div)`
  background:
    radial-gradient(circle at top right, rgba(59, 130, 246, 0.08), transparent 34%),
    radial-gradient(circle at bottom left, rgba(239, 68, 68, 0.08), transparent 32%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(246, 248, 252, 0.98) 100%);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  padding: 28px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 640px) {
    padding: 18px;
    gap: 16px;
  }
`;

export const Title = styled.h2`
  font-family: 'Sora', sans-serif;
  font-size: 1.6rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0 0 8px 0;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 12px;

  @media (max-width: 640px) {
    font-size: 1.2rem;
    padding-bottom: 10px;
  }
`;

export const StatRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 80px 1fr;
  align-items: center;
  gap: 20px;
  position: relative;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 12px 0;
    border-bottom: 1px solid var(--color-border);
  }
`;

export const StatLabel = styled.div`
  font-family: 'Sora', sans-serif;
  font-size: 0.95rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  text-align: center;
  letter-spacing: 0.05em;

  @media (max-width: 640px) {
    order: -1;
    font-size: 0.85rem;
  }
`;

export const SubjectCol = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-direction: ${({ $isRight }) => ($isRight ? 'row-reverse' : 'row')};

  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const StatValue = styled.span`
  font-family: 'Sora', sans-serif;
  font-size: 1.1rem;
  font-weight: ${({ $isWinner }) => ($isWinner ? '800' : '500')};
  color: ${({ $isWinner, $isRight }) => {
    if (!$isWinner) return 'var(--color-text-secondary)';
    return $isRight ? '#3B82F6' : '#EF4444';
  }};
  min-width: 32px;
  text-align: ${({ $isRight }) => ($isRight ? 'left' : 'right')};
`;

export const BarWrapper = styled.div`
  flex: 1;
  height: 10px;
  background: rgba(17, 24, 39, 0.06);
  border-radius: var(--radii-full);
  overflow: hidden;
  position: relative;
  display: flex;
  justify-content: ${({ $isRight }) => ($isRight ? 'flex-start' : 'flex-end')};

  @media (max-width: 640px) {
    height: 12px;
  }
`;

export const BarFill = styled(motion.div)`
  height: 100%;
  background: ${({ $isRight }) => ($isRight ? '#3B82F6' : '#EF4444')};
  border-radius: var(--radii-full);
`;

export const TotalRow = styled(StatRow)`
  margin-top: 12px;
  padding-top: 16px;
  border-top: 2px solid var(--color-border);

  @media (max-width: 640px) {
    margin-top: 8px;
    padding-top: 12px;
  }
`;

export const TotalLabel = styled(StatLabel)`
  color: var(--color-text-primary);
  font-size: 1.1rem;
  font-weight: 900;

  @media (max-width: 640px) {
    font-size: 0.9rem;
  }
`;

export const TotalValue = styled(StatValue)`
  font-size: 1.3rem;
  font-weight: 900;
  color: ${({ $isWinner, $isRight }) => {
    if (!$isWinner) return 'var(--color-text-primary)';
    return $isRight ? '#3B82F6' : '#EF4444';
  }};

  @media (max-width: 640px) {
    font-size: 1.15rem;
  }
`;
