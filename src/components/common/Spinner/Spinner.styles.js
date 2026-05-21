import styled from 'styled-components';

export const StyledSpinner = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  svg {
    stroke: ${({ $color }) => $color || 'var(--color-primary)'};
    width: ${({ $size }) => {
      switch ($size) {
        case 'sm': return '20px';
        case 'lg': return '60px';
        case 'md':
        default: return '40px';
      }
    }};
    height: ${({ $size }) => {
      switch ($size) {
        case 'sm': return '20px';
        case 'lg': return '60px';
        case 'md':
        default: return '40px';
      }
    }};
  }
`;

export const FullPageWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(244, 246, 248, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
`;
