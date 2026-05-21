import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider, StyleSheetManager } from 'styled-components';
import { store, persistor } from './app/store';
import { theme } from './styles/theme';
import { GlobalStyles } from './styles/GlobalStyles';
import { ToastProvider } from './contexts/ToastContext';
import Toast from './components/common/Toast';
import Header from './components/layout/Header';
import { PageTransition } from './components/layout/PageTransition';
import PageSEO from './seo/PageSEO';

const HomePage = lazy(() => import('./pages/HomePage'));
const DetailPage = lazy(() => import('./pages/DetailPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const ComparePage = lazy(() => import('./pages/ComparePage'));
const NotFound = lazy(() => import('./pages/NotFound'));

const App = () => {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <StyleSheetManager shouldForwardProp={(prop) => prop !== 'borderRadius'}>
            <ThemeProvider theme={theme}>
              <ToastProvider>
              <GlobalStyles />
              <Router>
                <Header />
                <main id="main-content" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 'calc(100vh - 70px)' }}>
                  <Suspense fallback={null}>
                  <Routes>
                    <Route
                      path="/"
                      element={
                        <PageTransition>
                          <>
                            <PageSEO title="Dex Laboratory - Home" description="Explore the Pokémon Pokédex" />
                            <HomePage />
                          </>
                        </PageTransition>
                      }
                    />
                    <Route
                      path="/pokemon/:id"
                      element={
                        <PageTransition>
                          <>
                            <PageSEO title="Pokémon Details" description="Detailed stats and info" />
                            <DetailPage />
                          </>
                        </PageTransition>
                      }
                    />
                    <Route
                      path="/team"
                      element={
                        <PageTransition>
                          <>
                            <PageSEO title="My Team" description="Manage your Pokémon team" />
                            <TeamPage />
                          </>
                        </PageTransition>
                      }
                    />
                    <Route
                      path="/compare"
                      element={
                        <PageTransition>
                          <>
                            <PageSEO title="Compare Pokémon" description="Side‑by‑side comparison" />
                            <ComparePage />
                          </>
                        </PageTransition>
                      }
                    />
                    <Route
                      path="*"
                      element={
                        <PageTransition>
                          <>
                            <PageSEO title="Page Not Found" description="The requested page does not exist" />
                            <NotFound />
                          </>
                        </PageTransition>
                      }
                    />
                  </Routes>
                  </Suspense>
                </main>
                <Toast />
              </Router>
            </ToastProvider>
          </ThemeProvider>
          </StyleSheetManager>
        </PersistGate>
      </Provider>
    </HelmetProvider>
  );
};

export default App;
