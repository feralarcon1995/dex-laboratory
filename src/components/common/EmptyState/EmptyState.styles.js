import styled from 'styled-components';
import { motion } from 'framer-motion';

export const Wrapper = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 24px;
  background-color: var(--color-surface);
  border-radius: var(--radii-xl);
  border: 1px dashed var(--color-border);
  max-width: 480px;
  margin: 0 auto;
  width: 100%;
`;

export const IconContainer = styled.div`
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 80px;
    height: 80px;
    
    ${({ $variant }) => {
      switch ($variant) {
        case 'error': return 'stroke: var(--color-error);';
        case 'team': return 'stroke: var(--color-primary);';
        case 'compare': return 'stroke: var(--color-accent-blue);';
        case 'search': return 'stroke: var(--color-text-muted);';
        default: return 'stroke: var(--color-text-secondary);';
      }
    }}
  }
`;

export const Title = styled.h3`
  font-size: 1.5rem;
  color: var(--color-text-primary);
  margin-bottom: 8px;
`;

export const Description = styled.p`
  font-size: 0.9375rem;
  color: var(--color-text-secondary);
  margin-bottom: 24px;
  line-height: 1.5;
`;

export const ActionContainer = styled.div`
  display: flex;
  justify-content: center;
`;
