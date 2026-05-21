import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useGetPokemonDetailQuery, useGetPokemonSpeciesQuery } from '../api/pokemonApi';
import { useConnectionStatus } from '../hooks/useConnectionStatus';
import { useQuerySourceState } from '../hooks/useQuerySourceState';
import DataSourceBadge from '../components/common/DataSourceBadge';
import PokemonDetail from '../features/pokemon/components/PokemonDetail';
import Skeleton from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import PageSEO from '../seo/PageSEO';
import { seoConfig } from '../seo/seoConfig';
import { formatPokemonName } from '../utils/formatters';

const DetailPageContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 16px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const TopNavRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
  transition: color var(--transitions-fast);
  padding: 4px 0;

  &:hover {
    color: var(--color-primary);
  }

  svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    fill: none;
    stroke-width: 2.5;
  }
`;

const Breadcrumb = styled.nav`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  text-transform: uppercase;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;

  span.separator {
    margin: 0 6px;
  }

  span.current {
    color: var(--color-primary);
  }
`;

export const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isOnline } = useConnectionStatus();

  const {
    data: pokemon,
    isLoading: isLoadingDetail,
    isFetching: isFetchingDetail,
    isError: isErrorDetail,
    refetch: refetchDetail
  } = useGetPokemonDetailQuery(id);

  const {
    data: species,
    isLoading: isLoadingSpecies,
    isFetching: isFetchingSpecies,
    isError: isErrorSpecies,
    refetch: refetchSpecies
  } = useGetPokemonSpeciesQuery(id);

  const handleBack = () => navigate(-1);
  const handleRetry = () => { refetchDetail(); refetchSpecies(); };

  const isLoading = isLoadingDetail || isLoadingSpecies;
  const isError = isErrorDetail || isErrorSpecies;
  const dataSourceState = useQuerySourceState({
    hasData: Boolean(pokemon && species),
    isFetching: isFetchingDetail || isFetchingSpecies,
    resetKey: `detail-${id}`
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

  const BackBtn = ({ label = 'Back' }) => (
    <BackButton onClick={handleBack} aria-label="Go back">
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
      {label}
    </BackButton>
  );

  if (isLoading) {
    return (
      <DetailPageContainer>
        <TopNavRow>
          <BackBtn />
        </TopNavRow>
        <Skeleton variant="detail" />
      </DetailPageContainer>
    );
  }

  if (isError || !pokemon) {
    return (
      <DetailPageContainer>
        <TopNavRow>
          <BackBtn />
        </TopNavRow>
        <EmptyState
          variant="error"
          title="Lab Error"
          description="Could not locate the biological record for this specimen. Please try again later."
          action={
            <button
              onClick={handleRetry}
              style={{
                fontFamily: "'Sora', sans-serif",
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'uppercase',
                background: 'var(--color-primary)',
                color: 'white',
                padding: '8px 16px',
                borderRadius: 'var(--radii-md)'
              }}
            >
              Retry
            </button>
          }
        />
      </DetailPageContainer>
    );
  }

  const nameFormatted = formatPokemonName(pokemon.name);
  const { title, description } = seoConfig.detail(nameFormatted, pokemon.id);

  return (
    <DetailPageContainer>
      <PageSEO
        title={title}
        description={description}
        image={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
      />

      <TopNavRow>
        <BackBtn />
        <Breadcrumb aria-label="Breadcrumb">
          <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Home</span>
          <span className="separator">&gt;</span>
          <span className="current">{nameFormatted}</span>
        </Breadcrumb>
      </TopNavRow>

      <DataSourceBadge state={dataSourceState} isOnline={isOnline} label={dataSourceLabel} />

      <PokemonDetail pokemon={pokemon} species={species} />
    </DetailPageContainer>
  );
};

export default DetailPage;