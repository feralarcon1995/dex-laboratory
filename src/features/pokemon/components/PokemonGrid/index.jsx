import React from 'react';
import { motion } from 'framer-motion';
import PokemonCard from '../PokemonCard';
import Skeleton from '../../../../components/common/Skeleton';
import EmptyState from '../../../../components/common/EmptyState';
import { useInfiniteScroll } from '../../../../hooks/useInfiniteScroll';
import { listVariants, cardVariants } from '../../../../styles/animations';
import { GridContainer, LoadingContainer, LoadingMoreContainer, Sentinel } from './PokemonGrid.styles';

export const PokemonGrid = ({
  pokemon = [],
  isLoading = false,
  isFetchingMore = false,
  hasMore = false,
  onLoadMore = () => {},
  emptyMessage
}) => {
  const sentinelRef = useInfiniteScroll({
    onLoadMore,
    hasMore,
    isLoading: isLoading || isFetchingMore
  });

  if (isLoading) {
    return (
      <LoadingContainer>
        {Array.from({ length: 10 }).map((_, index) => (
          <Skeleton key={index} variant="card" />
        ))}
      </LoadingContainer>
    );
  }

  if (pokemon.length === 0) {
    return (
      <EmptyState
        variant="search"
        title="No results"
        description={emptyMessage || 'We could not find any Pokémon that matches your scientific search.'}
      />
    );
  }

  return (
    <section>
      <GridContainer
        variants={listVariants}
        initial="hidden"
        animate="visible"
        role="list"
        aria-label="Listado de Pokémon"
      >
        {pokemon.map((poke) => (
          <motion.div
            key={poke.id}
            variants={cardVariants}
            role="listitem"
          >
            <PokemonCard pokemon={poke} />
          </motion.div>
        ))}

        {isFetchingMore && Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={`more-${index}`} variant="card" />
        ))}

        {hasMore && <Sentinel ref={sentinelRef} />}
      </GridContainer>

      {isFetchingMore && (
        <LoadingMoreContainer aria-live="polite">
          <Skeleton variant="text" width="180px" />
        </LoadingMoreContainer>
      )}
    </section>
  );
};

export default PokemonGrid;
