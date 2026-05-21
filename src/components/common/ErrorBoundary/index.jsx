import React, { Component } from 'react';
import styled from 'styled-components';

const ErrorContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 24px;
  background-color: var(--color-bg);
`;

const ContentBox = styled.div`
  background-color: var(--color-surface);
  border-radius: var(--radii-xl);
  box-shadow: var(--shadows-lg);
  border: 1px solid var(--color-border);
  padding: 40px;
  max-width: 480px;
  width: 100%;
`;

const IconWrapper = styled.div`
  margin-bottom: 24px;
  svg {
    width: 64px;
    height: 64px;
    stroke: var(--color-error);
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  color: var(--color-text-primary);
  margin-bottom: 12px;
`;

const Message = styled.p`
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 32px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
`;

const ActionButton = styled.button`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 1rem;
  padding: 10px 20px;
  border-radius: var(--radii-md);
  cursor: pointer;
  border: 2px solid transparent;
  transition: all var(--transitions-fast);

  &.primary {
    background-color: var(--color-primary);
    color: var(--color-surface);
    &:hover {
      background-color: var(--color-primary-dark);
    }
  }

  &.secondary {
    background-color: var(--color-surface-2);
    color: var(--color-text-primary);
    border-color: var(--color-border);
    &:hover {
      background-color: var(--color-border);
    }
  }
`;

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer>
          <ContentBox>
            <IconWrapper>
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </IconWrapper>
            <Title>Algo salió mal</Title>
            <Message>
              Ha ocurrido un error inesperado al renderizar esta sección. Puedes intentar recargar la página o volver al centro de investigación.
            </Message>
            <ButtonGroup>
              <ActionButton className="secondary" onClick={this.handleGoHome}>
                Volver al inicio
              </ActionButton>
              <ActionButton className="primary" onClick={this.handleReload}>
                Recargar página
              </ActionButton>
            </ButtonGroup>
          </ContentBox>
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
