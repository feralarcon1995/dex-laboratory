import styled from 'styled-components';
import { motion } from 'framer-motion';

export const PageContainer = styled(motion.div)`
  max-width: 1520px;
  margin: 0 auto;
  padding: 32px 24px 40px;
  display: flex;
  flex-direction: column;
  gap: 40px;

  @media (max-width: 640px) {
    padding: 24px 16px 32px;
    gap: 28px;
  }
`;

export const PageHeader = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Title = styled.h1`
  font-family: 'Sora', sans-serif;
  font-size: 3rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0;
  letter-spacing: 0.03em;

  @media (max-width: 640px) {
    font-size: 2rem;
  }
`;

export const Subtitle = styled.p`
  font-size: 1.15rem;
  color: var(--color-text-secondary);
  max-width: 760px;
  margin: 0 auto;
  line-height: 1.5;

  @media (max-width: 640px) {
    font-size: 1rem;
  }
`;

export const StatusRow = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 10px;
`;

export const LayoutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 40px;
  }
`;

export const MainCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  min-width: 0;
`;

export const SideCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  min-width: 0;
`;

export const LoadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 300px;
`;

export const LoadingText = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  letter-spacing: 0.05em;
`;
