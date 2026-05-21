import styled from 'styled-components';

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  min-height: 42px;
  border-radius: 9999px;
  border: 1.5px solid rgba(15, 23, 42, 0.1);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(248, 250, 252, 0.96) 100%),
    var(--color-surface);
  color: var(--color-text-primary);
  font-size: 0.9rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  box-shadow:
    0 12px 28px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 9999px;
    background: ${({ $state }) => {
      if ($state === 'fresh') return 'var(--color-success)';
      if ($state === 'refreshing') return 'var(--color-accent-blue)';
      if ($state === 'cached') return 'var(--color-warning, #d69e2e)';
      return 'var(--color-text-muted)';
    }};
    box-shadow: 0 0 0 5px rgba(255, 255, 255, 0.55);
  }

  @media (min-width: 900px) {
    padding: 12px 16px;
    min-height: 46px;
    font-size: 0.95rem;
  }

  @media (max-width: 640px) {
    padding: 7px 10px;
    font-size: 0.75rem;
  }
`;

export default null;