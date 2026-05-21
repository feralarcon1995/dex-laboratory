import React from 'react';
import { useNavigate } from 'react-router-dom';
import PokemonSprites from '../PokemonSprites';
import PokemonStats from '../PokemonStats';
import Badge from '../../../../components/common/Badge';
import Button from '../../../../components/common/Button';
import { useFavorites } from '../../../../hooks/useFavorites';
import { useToast } from '../../../../hooks/useToast';
import {
  formatPokemonId,
  formatPokemonName,
  formatHeight,
  formatWeight
} from '../../../../utils/formatters';
import {
  DetailWrapper,
  DetailHeader,
  IdLabel,
  Title,
  TypesWrapper,
  GridContainer,
  LeftColumn,
  RightColumn,
  DetailSection,
  SectionTitle,
  MetricsGrid,
  MetricItem,
  MetricLabel,
  MetricValue,
  DescriptionBlock,
  AbilitiesWrapper,
  AbilityBadge,
  ActionsContainer
} from './PokemonDetail.styles';

export const PokemonDetail = ({ pokemon = {}, species = {} }) => {
  const navigate = useNavigate();
  const { isInActiveTeam, addToTeam, removeFromTeam, isFull } = useFavorites();
  const { showToast } = useToast();

  const { id, name, sprites, types, stats, height, weight, abilities } = pokemon;
  const isFavorite = isInActiveTeam(id);

  const getTypesArray = () => {
    if (!types) return [];
    return types.map((t) => t.type?.name || t || '').filter(Boolean);
  };

  const typesArray = getTypesArray();

  const getFlavorText = () => {
    const entries = species?.flavor_text_entries || [];
    const enEntry = entries.find((e) => e.language?.name === 'en');
    if (enEntry) {
      return enEntry.flavor_text.replace(/[\n\f\r]/g, ' ');
    }
    return 'No description is available for this specimen in the records.';
  };

  const description = getFlavorText();

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      removeFromTeam(id);
      showToast(`${formatPokemonName(name)} removed from your team.`, 'warning');
    } else {
      if (isFull) {
        showToast('Your team is already full (maximum 6 Pokémon).', 'error');
        return;
      }
      addToTeam({
        id,
        name,
        sprite: sprites?.front_default || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
        types
      });
      showToast(`${formatPokemonName(name)} added to your team!`, 'success');
    }
  };

  const handleCompareClick = () => {
    navigate(`/compare?a=${name}`);
  };

  return (
    <DetailWrapper
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <DetailHeader $types={typesArray}>
        <IdLabel>{formatPokemonId(id)}</IdLabel>
        <Title>{formatPokemonName(name)}</Title>
        <TypesWrapper>
          {typesArray.map((t) => (
            <Badge key={t} type={t} size="lg">
              {t}
            </Badge>
          ))}
        </TypesWrapper>
      </DetailHeader>

      <GridContainer>
        <LeftColumn>
          <PokemonSprites sprites={sprites} name={name} />
          
          <ActionsContainer>
            <Button
              variant={isFavorite ? 'danger' : 'primary'}
              onClick={handleFavoriteToggle}
              size="lg"
              aria-label={isFavorite ? `Remove ${formatPokemonName(name)} from your team` : `Add ${formatPokemonName(name)} to your team`}
            >
            {isFavorite ? 'Remove from team' : 'Add to team'}
            </Button>
            <Button
              variant="secondary"
              onClick={handleCompareClick}
              size="lg"
              aria-label={`Compare ${formatPokemonName(name)} with another Pokémon`}
            >
            Compare with...
            </Button>
          </ActionsContainer>
        </LeftColumn>

        <RightColumn>
          <DetailSection>
            <SectionTitle>Lab Record</SectionTitle>
            <DescriptionBlock>{description}</DescriptionBlock>
          </DetailSection>

          <DetailSection>
            <SectionTitle>Physical Characteristics</SectionTitle>
            <MetricsGrid>
              <MetricItem>
                <MetricLabel>Height</MetricLabel>
                <MetricValue>{formatHeight(height)}</MetricValue>
              </MetricItem>
              <MetricItem>
                <MetricLabel>Weight</MetricLabel>
                <MetricValue>{formatWeight(weight)}</MetricValue>
              </MetricItem>
            </MetricsGrid>
          </DetailSection>

          <DetailSection>
            <SectionTitle>Abilities</SectionTitle>
            <AbilitiesWrapper>
              {abilities?.map((a) => {
                const aName = formatPokemonName(a.ability?.name || '');
                const isHidden = a.is_hidden;
                return (
                  <AbilityBadge
                    key={a.ability?.name}
                    className={isHidden ? 'hidden' : ''}
                    aria-label={`Ability ${aName}${isHidden ? ' hidden' : ''}`}
                  >
                    {aName}
                    {isHidden && <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-gold)' }}>[Hidden]</span>}
                  </AbilityBadge>
                );
              })}
            </AbilitiesWrapper>
          </DetailSection>

          <DetailSection>
            <SectionTitle>Base Stats</SectionTitle>
            <PokemonStats stats={stats} />
          </DetailSection>
        </RightColumn>
      </GridContainer>
    </DetailWrapper>
  );
};

export default PokemonDetail;
