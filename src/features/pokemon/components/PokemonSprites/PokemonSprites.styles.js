import styled from 'styled-components';
import { motion } from 'framer-motion';

export const SpritesContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 100%;
`;

export const MainImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 1;
  max-width: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  position: relative;
  overflow: hidden;
  padding: 16px;
  box-shadow: var(--shadows-sm);
`;

export const MainSprite = styled(motion.img)`
  width: 100%;
  height: 100%;
  object-fit: contain;
  image-rendering: pixelated;
  z-index: 1;
`;

export const ShinyBadge = styled(motion.span)`
  position: absolute;
  top: 12px;
  left: 12px;
  background: linear-gradient(135deg, var(--color-accent-gold) 0%, #D4AF37 100%);
  color: #1a1a1a;
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  padding: 4px 8px;
  border-radius: var(--radii-sm);
  box-shadow: var(--shadows-sm);
  z-index: 2;
  text-transform: uppercase;
`;

export const ThumbnailsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  width: 100%;
`;

export const Thumbnail = styled(motion.button)`
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $isActive }) => ($isActive ? 'var(--color-surface)' : 'var(--color-surface-2)')};
  border: 2px solid ${({ $isActive }) => ($isActive ? 'var(--color-primary)' : 'var(--color-border)')};
  border-radius: var(--radii-md);
  padding: 4px;
  overflow: hidden;
  transition: border-color var(--transitions-fast), background-color var(--transitions-fast);

  &:hover {
    border-color: var(--color-primary-light);
    background: var(--color-surface);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    image-rendering: pixelated;
  }
`;
