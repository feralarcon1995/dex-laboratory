import React from 'react';
import {
  StatsContainer,
  Title,
  StatRow,
  StatLabel,
  SubjectCol,
  StatValue,
  BarWrapper,
  BarFill,
  TotalRow,
  TotalLabel,
  TotalValue
} from './CompareStats.styles';

const STATS_MAP = [
  { key: 'hp', label: 'HP' },
  { key: 'attack', label: 'ATK' },
  { key: 'defense', label: 'DEF' },
  { key: 'special-attack', label: 'SATK' },
  { key: 'special-defense', label: 'SDEF' },
  { key: 'speed', label: 'SPD' }
];

export const CompareStats = ({ pokemonA, pokemonB }) => {
  const getStatVal = (pokemon, statKey) => {
    return pokemon.stats?.find((s) => s.stat.name === statKey)?.base_stat || 0;
  };

  const getStatsTotal = (pokemon) => {
    if (!pokemon.stats) return 0;
    return pokemon.stats.reduce((acc, s) => acc + s.base_stat, 0);
  };

  const totalA = getStatsTotal(pokemonA);
  const totalB = getStatsTotal(pokemonB);

  return (
    <StatsContainer
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <Title>Stat Analysis</Title>

      {STATS_MAP.map(({ key, label }) => {
        const valA = getStatVal(pokemonA, key);
        const valB = getStatVal(pokemonB, key);

        const isWinnerA = valA > valB;
        const isWinnerB = valB > valA;

        const maxVal = 255;
        const pctA = (valA / maxVal) * 100;
        const pctB = (valB / maxVal) * 100;

        return (
          <StatRow key={key}>
            <SubjectCol>
              <StatValue $isWinner={isWinnerA}>{valA}</StatValue>
              <BarWrapper>
                <BarFill
                  initial={{ width: 0 }}
                  animate={{ width: `${pctA}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </BarWrapper>
            </SubjectCol>

            <StatLabel>{label}</StatLabel>

            <SubjectCol $isRight>
              <StatValue $isRight $isWinner={isWinnerB}>{valB}</StatValue>
              <BarWrapper $isRight>
                <BarFill
                  $isRight
                  initial={{ width: 0 }}
                  animate={{ width: `${pctB}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </BarWrapper>
            </SubjectCol>
          </StatRow>
        );
      })}

      <TotalRow>
        <SubjectCol>
          <TotalValue $isWinner={totalA > totalB}>{totalA}</TotalValue>
        </SubjectCol>

        <TotalLabel>Total</TotalLabel>

        <SubjectCol $isRight>
          <TotalValue $isRight $isWinner={totalB > totalA}>{totalB}</TotalValue>
        </SubjectCol>
      </TotalRow>
    </StatsContainer>
  );
};

export default CompareStats;
