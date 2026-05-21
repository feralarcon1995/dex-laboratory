import React, { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGetPokemonDetailQuery } from '../api/pokemonApi';
import { useConnectionStatus } from '../hooks/useConnectionStatus';
import { useQuerySourceState } from '../hooks/useQuerySourceState';
import DataSourceBadge from '../components/common/DataSourceBadge';
import PageSEO from '../seo/PageSEO';
import { seoConfig } from '../seo/seoConfig';
import { formatPokemonName } from '../utils/formatters';
import CompareForm from '../features/compare/components/CompareForm';
import CompareCard from '../features/compare/components/CompareCard';
import CompareStats from '../features/compare/components/CompareStats';
import CompareRadar from '../features/compare/components/CompareRadar';
import Spinner from '../components/common/Spinner';
import {
  PageContainer,
  PageHeader,
  Title,
  Subtitle,
  StatusRow,
  LayoutGrid,
  MainCol,
  SideCol,
  LoadingWrapper,
  LoadingText
} from './ComparePage.styles';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } }
};

const ComparePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramA = searchParams.get('a') || '';
  const paramB = searchParams.get('b') || '';

  const [selectedA, setSelectedA] = useState(paramA);
  const [selectedB, setSelectedB] = useState(paramB);
  const { isOnline } = useConnectionStatus();

  const {
    data: pokemonA,
    isLoading: loadingA,
    isError: errorA
  } = useGetPokemonDetailQuery(selectedA, { skip: !selectedA });

  const {
    data: pokemonB,
    isLoading: loadingB,
    isError: errorB
  } = useGetPokemonDetailQuery(selectedB, { skip: !selectedB });

  const handleFormSubmit = useCallback(({ pokemonA: a, pokemonB: b }) => {
    setSelectedA(a);
    setSelectedB(b);
    setSearchParams({ a, b });
  }, [setSearchParams]);

  const hasComparison = selectedA && selectedB && pokemonA && pokemonB;
  const isLoading = (selectedA && loadingA) || (selectedB && loadingB);
  const hasError = errorA || errorB;
  const dataSourceState = useQuerySourceState({
    hasData: Boolean(pokemonA && pokemonB),
    isFetching: loadingA || loadingB,
    resetKey: `compare-${selectedA}-${selectedB}`
  });
  const dataSourceLabel = !isOnline
    ? 'Cached data'
    : dataSourceState === 'fresh'
      ? 'Fresh data'
      : dataSourceState === 'refreshing'
        ? 'Refreshing data'
        : dataSourceState === 'cached'
          ? 'Cached data'
          : 'Loading data';

  const nameA = pokemonA ? formatPokemonName(pokemonA.name) : '';
  const nameB = pokemonB ? formatPokemonName(pokemonB.name) : '';

  const seo = hasComparison
    ? seoConfig.compare(nameA, nameB)
    : { title: 'Pokémon Comparator', description: 'Select two Pokémon and compare their stats, types, and combat advantages.' };

  return (
    <PageContainer
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <PageSEO title={seo.title} description={seo.description} />

      <PageHeader>
        <Title>Pokémon Comparator</Title>
        <Subtitle>Select two Pokémon and run a detailed comparative analysis of their capabilities.</Subtitle>
        <StatusRow>
          <DataSourceBadge state={dataSourceState} isOnline={isOnline} label={dataSourceLabel} />
        </StatusRow>
      </PageHeader>

      <CompareForm
        initialA={paramA}
        initialB={paramB}
        onSubmit={handleFormSubmit}
      />

      {isLoading && (
        <LoadingWrapper>
          <Spinner size="lg" />
          <LoadingText>Loading Pokémon data...</LoadingText>
        </LoadingWrapper>
      )}

      {hasError && !isLoading && (
        <LoadingWrapper>
          <LoadingText>Error loading data. Check the names and try again.</LoadingText>
        </LoadingWrapper>
      )}

      {hasComparison && !isLoading && (
        <>
          <CompareCard pokemonA={pokemonA} pokemonB={pokemonB} />

          <LayoutGrid>
            <MainCol>
              <CompareStats pokemonA={pokemonA} pokemonB={pokemonB} />
            </MainCol>
            <SideCol>
              <CompareRadar pokemonA={pokemonA} pokemonB={pokemonB} />
            </SideCol>
          </LayoutGrid>
        </>
      )}
    </PageContainer>
  );
};

export default ComparePage;