import React from 'react';
import { formatPokemonId, formatPokemonName } from '../../../../utils/formatters';
import Badge from '../../../../components/common/Badge';
import {
  ArenaContainer,
  SubjectPanel,
  VersusColumn,
  VersusText,
  VersusDivider,
  SpriteContainer,
  SpriteBackground,
  SpriteImage,
  SubjectInfo,
  SubjectId,
  SubjectName,
  TypeContainer,
  StatRow,
  StatChip,
  StatLabel,
  StatValue,
  StatDivider
} from './CompareCard.styles';

export const CompareCard = ({ pokemonA, pokemonB }) => {
  const getTypesArray = (pokemon) => {
    const rawTypes = pokemon.types || [];
    return rawTypes.map((t) => {
      if (typeof t === 'string') return t;
      return t.type?.name || '';
    }).filter(Boolean);
  };

  const getStat = (pokemon, statName) => {
    const stat = pokemon.stats?.find((s) => {
      const name = typeof s === 'object' ? (s.stat?.name || s.name) : s;
      return name === statName;
    });
    return stat ? (stat.base_stat ?? stat.value ?? 0) : '—';
  };

  const typesA = getTypesArray(pokemonA);
  const typesB = getTypesArray(pokemonB);

  const spriteA = pokemonA.sprites?.other?.['official-artwork']?.front_default || pokemonA.sprites?.front_default || pokemonA.sprite;
  const spriteB = pokemonB.sprites?.other?.['official-artwork']?.front_default || pokemonB.sprites?.front_default || pokemonB.sprite;

  const PanelContent = ({ pokemon, types, sprite }) => (
    <>
      <SpriteContainer>
        <SpriteBackground />
        <SpriteImage
          src={sprite}
          alt={formatPokemonName(pokemon.name)}
          whileHover={{ scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        />
      </SpriteContainer>
      <SubjectInfo>
        <SubjectId>{formatPokemonId(pokemon.id)}</SubjectId>
        <SubjectName>{formatPokemonName(pokemon.name)}</SubjectName>
        <TypeContainer>
          {types.map((t) => <Badge key={t} type={t} />)}
        </TypeContainer>
        <StatRow>
          <StatChip>
            <StatLabel>HP</StatLabel>
            <StatValue>{getStat(pokemon, 'hp')}</StatValue>
          </StatChip>
          <StatDivider />
          <StatChip>
            <StatLabel>ATK</StatLabel>
            <StatValue>{getStat(pokemon, 'attack')}</StatValue>
          </StatChip>
          <StatDivider />
          <StatChip>
            <StatLabel>SPD</StatLabel>
            <StatValue>{getStat(pokemon, 'speed')}</StatValue>
          </StatChip>
        </StatRow>
      </SubjectInfo>
    </>
  );

  return (
    <ArenaContainer>
      <SubjectPanel
        $isAlpha
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <PanelContent pokemon={pokemonA} types={typesA} sprite={spriteA} />
      </SubjectPanel>

      <VersusColumn
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
      >
        <VersusText>VS</VersusText>
      </VersusColumn>

      <VersusDivider>
        <span>VS</span>
      </VersusDivider>

      <SubjectPanel
        $isAlpha={false}
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <PanelContent pokemon={pokemonB} types={typesB} sprite={spriteB} />
      </SubjectPanel>
    </ArenaContainer>
  );
};

export default CompareCard;