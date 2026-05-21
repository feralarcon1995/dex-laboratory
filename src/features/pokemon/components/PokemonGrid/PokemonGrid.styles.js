import styled from 'styled-components';
import { motion } from 'framer-motion';

export const GridContainer = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  padding: 18px 0;
  width: 100%;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }

  @media (min-width: 1440px) {
    grid-template-columns: repeat(5, 1fr);
  }
`;

export const LoadingContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
  padding: 18px 0;
  width: 100%;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }

  @media (min-width: 1440px) {
    grid-template-columns: repeat(5, 1fr);
  }
`;

export const LoadingMoreContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0 0;
  width: 100%;
`;

export const Sentinel = styled.div`
  height: 20px;
  width: 100%;
  grid-column: 1 / -1;
  visibility: hidden;
  pointer-events: none;
`;
