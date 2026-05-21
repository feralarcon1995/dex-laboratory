import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../../../hooks/useFavorites';
import { useToast } from '../../../../hooks/useToast';
import { usePrefetchPokemon } from '../../../../hooks/usePrefetchPokemon';
import { useGetPokemonDetailQuery } from '../../../../api/pokemonApi';
import { formatPokemonId, formatPokemonName } from '../../../../utils/formatters';
import Badge from '../../../../components/common/Badge';
import {
  CardWrapper,
  FavoriteButton,
  ImageContainer,
  SpriteImage,
  IdLabel,
  Name,
  BadgeContainer
} from './PokemonCard.styles';

export const PokemonCard = React.memo(({ pokemon }) => {
  const navigate = useNavigate();
  const { isInActiveTeam, addToTeam, removeFromTeam, isFull } = useFavorites();
  const { showToast } = useToast();
  const prefetchPokemon = usePrefetchPokemon();

  const { data: detailData } = useGetPokemonDetailQuery(pokemon.id, {
    skip: !!pokemon.types
  });

  const activePokemon = pokemon.types ? pokemon : detailData || pokemon;
  const { id, name, sprite, types } = activePokemon;

  const isFavorite = isInActiveTeam(id);
  const primaryType = types?.[0]?.type?.name || types?.[0] || '';

  const handleCardClick = () => {
    navigate(`/pokemon/${id}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      removeFromTeam(id);
      showToast(`${formatPokemonName(name)} removido de tu equipo.`, 'warning');
    } else {
      if (isFull) {
        showToast('Tu equipo ya está lleno (máximo 6 Pokémon).', 'error');
        return;
      }
      addToTeam(activePokemon);
      showToast(`${formatPokemonName(name)} agregado a tu equipo!`, 'success');
    }
  };

  const handleMouseEnter = () => {
    prefetchPokemon(id.toString());
  };

  const getTypesArray = () => {
    if (!types) return [];
    return types.map((t) => {
      if (typeof t === 'string') return t;
      return t.type?.name || '';
    }).filter(Boolean);
  };

  const typesArray = getTypesArray();

  return (
    <CardWrapper
      $type={primaryType}
      onClick={handleCardClick}
      onMouseEnter={handleMouseEnter}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      role="article"
      aria-label={`Pokémon ${formatPokemonName(name)}, número ${formatPokemonId(id)}`}
    >
      <FavoriteButton
        $isFavorite={isFavorite}
        onClick={handleFavoriteClick}
        whileTap={{ scale: 1.3 }}
        aria-label={isFavorite ? `Remover ${formatPokemonName(name)} del equipo` : `Agregar ${formatPokemonName(name)} al equipo`}
      >
        <svg viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </FavoriteButton>

      <ImageContainer>
        <SpriteImage
          src={sprite || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
          alt={formatPokemonName(name)}
          loading="lazy"
        />
      </ImageContainer>

      <IdLabel>{formatPokemonId(id)}</IdLabel>
      <Name>{formatPokemonName(name)}</Name>

      <BadgeContainer>
        {typesArray.map((t) => (
          <Badge key={t} type={t}>
            {t}
          </Badge>
        ))}
      </BadgeContainer>
    </CardWrapper>
  );
});

PokemonCard.displayName = 'PokemonCard';

export default PokemonCard;
