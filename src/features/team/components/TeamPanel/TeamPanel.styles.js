import styled from 'styled-components';
import { motion } from 'framer-motion';

export const PanelContainer = styled(motion.aside)`
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

export const PanelTitle = styled.h3`
  font-family: 'Sora', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 1.15rem;
  color: var(--color-text-primary);
  margin: 0;
`;

const gradeColor = {
  S: '#2F855A',
  A: '#2B6CB0',
  B: '#3182CE',
  C: '#D69E2E'
};

export const ScoreBadge = styled.span`
  min-width: 32px;
  height: 32px;
  border-radius: var(--radii-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  color: #fff;
  background: ${({ $grade }) => gradeColor[$grade] || '#718096'};
`;

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SectionTitle = styled.h4`
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Sora', sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
`;

export const DiagnosisText = styled.p`
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.82rem;
  line-height: 1.4;
`;

export const BadgeList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const MatrixGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const MatrixCell = styled.div`
  border: 1px solid var(--color-border);
  border-radius: var(--radii-sm);
  padding: 6px;
  background: var(--color-surface-2);
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
  justify-content: center;
`;

export const CellValue = styled.span`
  font-family: 'Sora', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ $val }) => {
    if ($val > 0) return 'var(--color-error)';
    if ($val < 0) return 'var(--color-success)';
    return 'var(--color-text-secondary)';
  }};
`;
