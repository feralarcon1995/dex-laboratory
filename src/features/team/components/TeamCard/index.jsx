import { useNavigate } from 'react-router-dom';
import { useGetPokemonDetailQuery } from '../../../../api/pokemonApi';
import { useFavorites } from '../../../../hooks/useFavorites';
import { useToast } from '../../../../hooks/useToast';
import { formatPokemonName } from '../../../../utils/formatters';
import Badge from '../../../../components/common/Badge';
import { getTypeGradient, getTypeColor } from '../../../../utils/typeColors';
import {
  CardWrapper,
  DeleteButton,
  SlotWatermark,
  DragHandle,
  DragHandleLeft,
  DragHandleText,
  DragHandleIndex,
  PokeBallImage,
  ImageWrapper,
  PokemonImage,
  PokemonName,
  TypeRow,
  StatsContainer,
  StatBox,
  StatLabel,
  StatValue
} from './TeamCard.styles';

export const TeamCard = ({ pokemon, slotIndex = null, isDragging = false }) => {
  const navigate = useNavigate();
  const { removeFromTeam } = useFavorites();
  const { showToast } = useToast();
  const { data: detailData } = useGetPokemonDetailQuery(pokemon.id);

  const { id, name, sprite, types } = pokemon;

  const handleRemove = (e) => {
    e.stopPropagation();
    removeFromTeam(id);
    showToast(`${formatPokemonName(name)} removed from the team.`, 'warning');
  };

  const getTypesArray = () => {
    const activeTypes = types || detailData?.types;
    if (!activeTypes) return [];
    return activeTypes.map((t) => {
      if (typeof t === 'string') return t;
      return t.type?.name || '';
    }).filter(Boolean);
  };

  const typesArray = getTypesArray();
  const primaryType = typesArray[0] || 'normal';
  const gradient = getTypeGradient(typesArray);
  const primaryColor = getTypeColor(primaryType).border;

  const hp = detailData?.stats?.find((s) => s.stat.name === 'hp')?.base_stat ?? '...';
  const atk = detailData?.stats?.find((s) => s.stat.name === 'attack')?.base_stat ?? '...';

  const handleOpenDetail = () => {
    if (isDragging) return;
    navigate(`/pokemon/${id}`);
  };

  return (
    <CardWrapper
      $primaryColor={primaryColor}
      $type={primaryType}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={handleOpenDetail}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenDetail();
        }
      }}
    >
      {slotIndex !== null && <SlotWatermark>{slotIndex + 1}</SlotWatermark>}

      {slotIndex !== null && (
        <DragHandle
          type="button"
          aria-label={`Drag ${formatPokemonName(name)} to reorder`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          tabIndex={-1}
        >
          <DragHandleLeft>
            <PokeBallImage src="/pokeball.png" alt="" aria-hidden="true" />
            <DragHandleText>Drag to reorder</DragHandleText>
          </DragHandleLeft>
          <DragHandleIndex>{slotIndex + 1}</DragHandleIndex>
        </DragHandle>
      )}

      <DeleteButton
        onPointerDown={(e) => e.stopPropagation()}
        onClick={handleRemove}
        aria-label={`Remove ${formatPokemonName(name)} from the team`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </DeleteButton>

      <ImageWrapper $gradient={gradient}>
        <PokemonImage src={sprite || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`} alt={formatPokemonName(name)} />
      </ImageWrapper>

      <PokemonName>{formatPokemonName(name)}</PokemonName>

      <TypeRow>
        {typesArray.map((t) => (
          <Badge key={t} type={t}>
            {t}
          </Badge>
        ))}
      </TypeRow>

      <StatsContainer>
        <StatBox>
          <StatLabel>HP</StatLabel>
          <StatValue>{hp}</StatValue>
        </StatBox>
        <StatBox>
          <StatLabel>ATK</StatLabel>
          <StatValue>{atk}</StatValue>
        </StatBox>
      </StatsContainer>
    </CardWrapper>
  );
};

export default TeamCard;
