import styled from 'styled-components';
import { motion } from 'framer-motion';
import { getTypeColor } from '../../../../utils/typeColors';

export const CardWrapper = styled(motion.article)`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-lg);
  padding: 18px 16px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  cursor: pointer;
  overflow: hidden;
  box-shadow: var(--shadows-sm);
  transition: border-color var(--transitions-fast), box-shadow var(--transitions-fast);
  min-height: 260px;

  background: ${({ $type }) => {
    if (!$type) return 'var(--color-surface)';
    const color = getTypeColor($type);
    return `linear-gradient(135deg, ${color.bg}26 0%, var(--color-surface) 100%)`;
  }};

  &:hover {
    border-color: ${({ $type }) => ($type ? getTypeColor($type).border : 'var(--color-text-muted)')};
  }

  @media (max-width: 640px) {
    min-height: 228px;
    padding: 16px 14px 14px;
  }
`;

export const FavoriteButton = styled(motion.button)`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-full);
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  color: ${({ $isFavorite }) => ($isFavorite ? 'var(--color-primary)' : 'var(--color-text-muted)')};
  transition: color var(--transitions-fast), border-color var(--transitions-fast);

  &:hover {
    color: var(--color-primary);
    border-color: var(--color-text-muted);
  }

  svg {
    width: 18px;
    height: 18px;
    fill: ${({ $isFavorite }) => ($isFavorite ? 'currentColor' : 'none')};
    stroke: currentColor;
    stroke-width: 2px;
  }
`;

export const ImageContainer = styled.div`
  width: 132px;
  height: 132px;
  margin-top: 16px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;

  @media (max-width: 640px) {
    width: 108px;
    height: 108px;
    margin-top: 12px;
    margin-bottom: 8px;
  }
`;

export const SpriteImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  z-index: 1;
  image-rendering: pixelated;
`;

export const IdLabel = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
  margin-bottom: 2px;
`;

export const Name = styled.h3`
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  font-size: 1.45rem;
  color: var(--color-text-primary);
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin-bottom: 12px;
  text-align: center;

  @media (max-width: 640px) {
    font-size: 1.2rem;
    margin-bottom: 10px;
  }
`;

export const BadgeContainer = styled.div`
  display: flex;
  gap: 6px;
  justify-content: center;
  width: 100%;
`;
