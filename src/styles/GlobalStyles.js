import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --color-primary: #CC0000;
    --color-primary-dark: #990000;
    --color-primary-light: #FF3333;
    --color-bg: #F4F6F8;
    --color-surface: #FFFFFF;
    --color-surface-2: #EEF1F5;
    --color-border: #DDE3EC;
    --color-text-primary: #1A1D23;
    --color-text-secondary: #4A5568;
    --color-text-muted: #718096;
    --color-accent-gold: #F6C90E;
    --color-accent-blue: #2B6CB0;
    --color-success: #276749;
    --color-warning: #C05621;
    --color-error: #C53030;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    height: 100%;
    width: 100%;
  }

  body {
    background-color: var(--color-bg);
    color: var(--color-text-primary);
    font-family: 'Nunito', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  /* Ensure the main app container uses the app background and fills the viewport */
  #root {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: var(--color-bg);
  }

  main, #main-content {
    flex: 1 1 auto;
    background-color: var(--color-bg);
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Sora', sans-serif;
    font-weight: 700;
    line-height: 1.2;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button, input, select, textarea {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
  }

  button {
    cursor: pointer;
  }

  *:focus-visible {
    outline: 2px solid var(--color-accent-blue);
    outline-offset: 2px;
  }

  ::selection {
    background-color: var(--color-primary);
    color: var(--color-surface);
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-bg);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-border);
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-muted);
  }
`;
