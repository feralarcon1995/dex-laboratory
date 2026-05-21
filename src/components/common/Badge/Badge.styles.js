import styled from 'styled-components';
import { motion } from 'framer-motion';
import { getTypeColor } from '../../../utils/typeColors';

export const StyledBadge = styled(motion.span)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  border-radius: var(--radii-full);
  border: 1px solid;
  letter-spacing: 0.05em;
  user-select: none;

  background-color: ${({ $type }) => getTypeColor($type).bg};
  color: ${({ $type }) => getTypeColor($type).text};
  border-color: ${({ $type }) => getTypeColor($type).border};

  ${({ $size }) => {
    switch ($size) {
      case 'sm':
        return `
          font-size: 0.75rem;
          padding: 2px 8px;
        `;
      case 'lg':
        return `
          font-size: 1rem;
          padding: 6px 16px;
        `;
      case 'md':
      default:
        return `
          font-size: 0.875rem;
          padding: 4px 12px;
        `;
    }
  }}
`;
