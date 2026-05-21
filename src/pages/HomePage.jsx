import React, { useMemo } from 'react';
import styled from 'styled-components';
import { useSearchFilters } from '../features/search/hooks/useSearchFilters';
import { useDebounce } from '../hooks/useDebounce';
import { useConnectionStatus } from '../hooks/useConnectionStatus';
import { usePokemonList } from '../hooks/usePokemonList';
import { useQuerySourceState } from '../hooks/useQuerySourceState';
import DataSourceBadge from '../components/common/DataSourceBadge';
import {
  useGetAllPokemonNamesQuery,
  useGetPokemonByTypeQuery,
  useGetMultiplePokemonQuery
} from '../api/pokemonApi';
import { GENERATIONS } from '../utils/generationRanges';
import SearchBar from '../features/search/components/SearchBar';
import FilterBar from '../features/search/components/FilterBar';
import PokemonGrid from '../features/pokemon/components/PokemonGrid';
import PageSEO from '../seo/PageSEO';
import { seoConfig } from '../seo/seoConfig';

const HomeContainer = styled.div`
  max-width: 1520px;
  margin: 0 auto;
  padding: 32px 24px 40px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media (max-width: 640px) {
    padding: 24px 16px 32px;
    gap: 24px;
  }
`;

const HeaderSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const Title = styled.h1`
  font-size: clamp(2.3rem, 3.4vw, 4.2rem);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary);
  line-height: 1.1;
`;

const Subtitle = styled.p`
  color: var(--color-text-secondary);
  font-size: 1.1rem;
  margin-top: 6px;
  max-width: 760px;
  line-height: 1.5;

  @media (min-width: 900px) {
    font-size: 1.18rem;
  }
`;

const StatusRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;
`;

const ControlsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  width: 100%;
  position: relative;

  @media (min-width: 1100px) {
    gap: 24px;
  }

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const HomePage = () => {
  const { isOnline } = useConnectionStatus();
  const {
    search,
    types,
    generation,
    setSearch,
    setTypes,
    setGeneration,
    clearFilters,
    hasActiveFilters,
    activeFilterCount
  } = useSearchFilters();

  const debouncedSearch = useDebounce(search, 300);

  const {
    pokemon: normalPokemon,
    isLoading: isLoadingNormal,
    isFetching: isFetchingNormal,
    isFetchingMore: isFetchingMoreNormal,
    hasMore: hasMoreNormal,
    loadMore: loadMoreNormal,
    error: errorNormal
  } = usePokemonList();

  const { data: allNamesData, isLoading: isLoadingNames, isFetching: isFetchingNames, error: errorNames } = useGetAllPokemonNamesQuery();

  const { data: type1Data, isFetching: isFetchingType1 } = useGetPokemonByTypeQuery(types[0] || '', { skip: !types[0] });
  const { data: type2Data, isFetching: isFetchingType2 } = useGetPokemonByTypeQuery(types[1] || '', { skip: !types[1] });
  const { data: type3Data, isFetching: isFetchingType3 } = useGetPokemonByTypeQuery(types[2] || '', { skip: !types[2] });

  const filteredPokemonList = useMemo(() => {
    if (!hasActiveFilters || !allNamesData) return [];

    let result = [...allNamesData];

    if (types.length > 0) {
      const typeSets = [];
      if (types[0] && type1Data) typeSets.push(new Set(type1Data.map((p) => p.id)));
      if (types[1] && type2Data) typeSets.push(new Set(type2Data.map((p) => p.id)));
      if (types[2] && type3Data) typeSets.push(new Set(type3Data.map((p) => p.id)));

      if (typeSets.length > 0) {
        result = result.filter((p) => typeSets.every((set) => set.has(p.id)));
      } else {
        return [];
      }
    }

    if (generation) {
      const genRange = GENERATIONS[generation]?.range;
      if (genRange) {
        const [start, end] = genRange;
        result = result.filter((p) => p.id >= start && p.id <= end);
      }
    }

    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase().trim();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(query) || p.id.toString() === query
      );
    }

    return result.slice(0, 40);
  }, [hasActiveFilters, allNamesData, types, type1Data, type2Data, type3Data, generation, debouncedSearch]);

  const filteredIds = useMemo(() => filteredPokemonList.map((p) => p.id), [filteredPokemonList]);

  const {
    data: detailsData,
    isLoading: isLoadingDetails,
    isFetching: isFetchingDetails,
    error: errorDetails
  } = useGetMultiplePokemonQuery(filteredIds, {
    skip: filteredIds.length === 0
  });

  const displayPokemon = useMemo(() => {
    if (hasActiveFilters) {
      if (!detailsData) return [];
      return detailsData.map((detail) => ({
        id: detail.id,
        name: detail.name,
        sprite: detail.sprites?.front_default || detail.sprite || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${detail.id}.png`,
        types: detail.types
      }));
    }
    return normalPokemon;
  }, [hasActiveFilters, detailsData, normalPokemon]);

  const normalDataState = useQuerySourceState({
    hasData: normalPokemon.length > 0,
    isFetching: isFetchingNormal || isFetchingMoreNormal,
    resetKey: 'normal-list'
  });

  const filteredDataState = useQuerySourceState({
    hasData: detailsData !== undefined,
    isFetching: isFetchingNames || isFetchingType1 || isFetchingType2 || isFetchingType3 || isFetchingDetails,
    resetKey: `filtered-${filteredIds.join('-')}-${types.join('-')}-${generation}-${debouncedSearch}`
  });

  const dataSourceState = hasActiveFilters ? filteredDataState : normalDataState;
  const dataSourceLabel = !isOnline
    ? 'Cached data'
    : dataSourceState === 'fresh'
      ? 'Fresh data'
      : dataSourceState === 'refreshing'
        ? 'Refreshing data'
        : dataSourceState === 'cached'
          ? 'Cached data'
          : 'Loading data';

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearchClear = () => {
    setSearch('');
  };

  const handleTypeToggle = (type) => {
    const updatedTypes = types.includes(type)
      ? types.filter((t) => t !== type)
      : [...types, type].slice(0, 3);
    setTypes(updatedTypes);
  };

  const handleGenerationChange = (gen) => {
    setGeneration(gen);
  };

  const handleClearFilters = () => {
    clearFilters();
  };

  const isSearchingOrFiltering = hasActiveFilters && (isLoadingNames || isFetchingType1 || isFetchingType2 || isFetchingType3 || isFetchingDetails);

  const mainError = errorNormal || errorNames || errorDetails;

  return (
    <HomeContainer>
      <PageSEO title={seoConfig.home.title} description={seoConfig.home.description} />

      <HeaderSection>
        <Title>Dex Laboratory</Title>
        <Subtitle>Research specimens and index your competitive team with a clearer, roomier interface.</Subtitle>
        <StatusRow aria-label="Data source status">
          <DataSourceBadge state={dataSourceState} isOnline={isOnline} label={dataSourceLabel} />
        </StatusRow>
      </HeaderSection>

      <ControlsWrapper>
        <SearchBar
          value={search}
          onChange={handleSearchChange}
          onSelect={(item) => setSearch(item.name)}
          onClear={handleSearchClear}
          isLoading={isSearchingOrFiltering}
          options={allNamesData}
          label="Search Pokémon"
          hint="Type a name or ID and pick a specimen from the list."
        />
        <FilterBar
          selectedTypes={types}
          selectedGeneration={generation}
          onTypeToggle={handleTypeToggle}
          onGenerationChange={handleGenerationChange}
          onClear={handleClearFilters}
          activeFilterCount={activeFilterCount}
        />
      </ControlsWrapper>

      <PokemonGrid
        pokemon={displayPokemon}
        isLoading={hasActiveFilters ? isLoadingDetails : isLoadingNormal}
        isFetchingMore={!hasActiveFilters && isFetchingMoreNormal}
        hasMore={!hasActiveFilters && hasMoreNormal}
        onLoadMore={loadMoreNormal}
        emptyMessage={mainError ? "An error occurred while loading laboratory data. Please reload and try again." : undefined}
      />
    </HomeContainer>
  );
};

export default HomePage;
