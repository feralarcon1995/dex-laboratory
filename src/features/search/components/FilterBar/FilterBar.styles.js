import styled from 'styled-components';
import { motion } from 'framer-motion';

const TYPE_PALETTES = {
  normal:   { bg: '#f0ede8', text: '#6b6560', border: '#d4cfc9', dot: '#a8a098' },
  fire:     { bg: '#fff0e8', text: '#c0440a', border: '#f9c09a', dot: '#f06030' },
  water:    { bg: '#e8f4ff', text: '#1a5fa8', border: '#9dcbf5', dot: '#3b9ae0' },
  grass:    { bg: '#edfaee', text: '#1e7a38', border: '#96dfaa', dot: '#3dba5f' },
  electric: { bg: '#fffce8', text: '#9a7200', border: '#f5df6a', dot: '#f0c800' },
  ice:      { bg: '#eafaff', text: '#1a7a90', border: '#88daea', dot: '#40c4d8' },
  fighting: { bg: '#fff0f0', text: '#9e2020', border: '#f0aaaa', dot: '#d03030' },
  poison:   { bg: '#f8eeff', text: '#6a1e9a', border: '#d8aaf0', dot: '#a040c0' },
  ground:   { bg: '#fdf6e8', text: '#8a5a00', border: '#e8cca0', dot: '#c89048' },
  flying:   { bg: '#f0f4ff', text: '#3050a0', border: '#b8c8f0', dot: '#6890f0' },
  psychic:  { bg: '#fff0f6', text: '#a81060', border: '#f8a8c8', dot: '#f85888' },
  bug:      { bg: '#f2faec', text: '#3c6818', border: '#b4da80', dot: '#78c850' },
  rock:     { bg: '#f5f2e8', text: '#6a5a28', border: '#d4c88a', dot: '#b8a038' },
  ghost:    { bg: '#f0eef8', text: '#3a2870', border: '#b8aee0', dot: '#705898' },
  dragon:   { bg: '#eef0ff', text: '#1a2898', border: '#9aa8f0', dot: '#6f35fc' },
  dark:     { bg: '#eeecec', text: '#2e2520', border: '#b8b0a8', dot: '#705848' },
  steel:    { bg: '#eff2f5', text: '#3a4a5a', border: '#b0bece', dot: '#b8b8d0' },
  fairy:    { bg: '#fff0fa', text: '#9a2878', border: '#f0b8e0', dot: '#ee99ac' },
};

export const Container = styled.div`
  width: auto;
  max-width: none;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
  align-items: flex-end;

  @media (max-width: 900px) {
    width: 100%;
    align-items: stretch;
  }
`;

export const ToggleButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.04em;
  color: var(--color-text-secondary);
  background-color: var(--color-surface);
  border: 1.5px solid var(--color-border);
  height: 62px;
  padding: 0 24px;
  border-radius: 9999px;
  align-self: flex-start;
  cursor: pointer;
  transition: all var(--transitions-fast);

  &:hover {
    color: var(--color-text-primary);
    border-color: var(--color-text-muted);
  }

  svg:first-child {
    width: 13px;
    height: 13px;
    stroke: currentColor;
    opacity: 0.7;
  }

  svg.chevron {
    width: 14px;
    height: 14px;
    stroke: currentColor;
    opacity: 0.5;
    transition: transform var(--transitions-fast);
    transform: ${({ $isOpen }) => ($isOpen ? 'rotate(180deg)' : 'rotate(0deg)')};
  }

  @media (max-width: 900px) {
    align-self: flex-end;
  }

  @media (max-width: 640px) {
    height: 50px;
    padding: 0 16px;
  }
`;

export const ActiveBadgeCount = styled(motion.span)`
  background-color: var(--color-primary);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  border-radius: 9999px;
  min-width: 17px;
  height: 17px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
`;

export const CollapsibleSection = styled(motion.div)`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: min(92vw, 1080px);
  background-color: var(--color-surface);
  border: 1.5px solid var(--color-border);
  border-radius: 16px;
  padding: 24px 26px 22px;
  box-shadow: 0 10px 32px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow: hidden;
  z-index: 30;

  @media (max-width: 900px) {
    left: 0;
    right: 0;
    width: 100%;
  }
`;

export const FilterRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const GroupLabel = styled.span`
  font-size: 0.86rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

export const TypesGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

export const TypeDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  flex-shrink: 0;
  background-color: ${({ $type }) => TYPE_PALETTES[$type]?.dot ?? '#aaa'};
`;

export const TypeChip = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: capitalize;
  padding: 8px 13px 8px 11px;
  border-radius: 9999px;
  border: 1.5px solid;
  cursor: pointer;
  user-select: none;
  transition: opacity var(--transitions-fast), box-shadow var(--transitions-fast);

  ${({ $isActive, $type }) => {
    const palette = TYPE_PALETTES[$type] ?? { bg: '#f0f0f0', text: '#555', border: '#ccc' };
    if ($isActive) {
      return `
        background-color: ${palette.bg};
        color: ${palette.text};
        border-color: ${palette.border};
        box-shadow: 0 0 0 2px ${palette.border};
      `;
    }
    return `
      background-color: var(--color-surface-2, #f7f7f7);
      color: var(--color-text-muted);
      border-color: var(--color-border);
      opacity: 0.8;
      &:hover {
        background-color: ${palette.bg};
        color: ${palette.text};
        border-color: ${palette.border};
        opacity: 1;
      }
    `;
  }}
`;

export const Divider = styled.div`
  height: 1px;
  background-color: var(--color-border);
  opacity: 0.6;
`;

export const GenerationRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

export const GenButton = styled(motion.button)`
  font-size: 0.9rem;
  font-weight: 700;
  padding: 10px 0;
  width: 46px;
  border-radius: 12px;
  border: 1.5px solid;
  cursor: pointer;
  text-align: center;
  transition: all var(--transitions-fast);

  ${({ $isActive }) => $isActive
    ? `
      background-color: var(--color-primary);
      color: #fff;
      border-color: var(--color-primary-dark, var(--color-primary));
      box-shadow: 0 1px 4px rgba(0,0,0,0.18);
    `
    : `
      background-color: var(--color-surface-2, #f7f7f7);
      color: var(--color-text-secondary);
      border-color: var(--color-border);
      &:hover {
        border-color: var(--color-primary);
        color: var(--color-primary);
      }
    `
  }
`;

export const ClearAllButton = styled(motion.button)`
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--color-error, #c53030);
  background: none;
  border: none;
  cursor: pointer;
  align-self: flex-end;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 6px;
  border-radius: 6px;
  transition: background-color var(--transitions-fast);

  &:hover {
    background-color: rgba(197, 48, 48, 0.08);
  }
`;