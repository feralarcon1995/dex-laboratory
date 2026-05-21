import React from 'react';
import styled from 'styled-components';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { formatPokemonName } from '../../../../utils/formatters';

const RadarCard = styled.div`
  background:
    radial-gradient(circle at top left, rgba(239, 68, 68, 0.08), transparent 30%),
    radial-gradient(circle at top right, rgba(59, 130, 246, 0.08), transparent 30%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(246, 248, 252, 0.98) 100%);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  padding: 28px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 480px;

  @media (max-width: 1024px) {
    height: 420px;
  }

  @media (max-width: 640px) {
    padding: 18px;
    gap: 16px;
    height: 340px;
  }
`;

const Title = styled.h2`
  font-family: 'Sora', sans-serif;
  font-size: 1.6rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 12px;

  @media (max-width: 640px) {
    font-size: 1.2rem;
    padding-bottom: 10px;
  }
`;

const ChartFrame = styled.div`
  flex: 1;
  min-height: 0;
  border-radius: var(--radii-lg);
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(0, 0, 0, 0.05);
  padding: 12px;

  @media (max-width: 640px) {
    padding: 6px;
  }
`;

export const CompareRadar = ({ pokemonA, pokemonB }) => {
  const getStatVal = (pokemon, statKey) => {
    return pokemon.stats?.find((s) => s.stat.name === statKey)?.base_stat || 0;
  };

  const nameA = formatPokemonName(pokemonA.name);
  const nameB = formatPokemonName(pokemonB.name);

  const data = [
    { subject: 'HP', A: getStatVal(pokemonA, 'hp'), B: getStatVal(pokemonB, 'hp') },
    { subject: 'ATK', A: getStatVal(pokemonA, 'attack'), B: getStatVal(pokemonB, 'attack') },
    { subject: 'DEF', A: getStatVal(pokemonA, 'defense'), B: getStatVal(pokemonB, 'defense') },
    { subject: 'SATK', A: getStatVal(pokemonA, 'special-attack'), B: getStatVal(pokemonB, 'special-attack') },
    { subject: 'SDEF', A: getStatVal(pokemonA, 'special-defense'), B: getStatVal(pokemonB, 'special-defense') },
    { subject: 'SPD', A: getStatVal(pokemonA, 'speed'), B: getStatVal(pokemonB, 'speed') }
  ];

  return (
    <RadarCard>
      <Title>Attribute Comparison</Title>
      <ChartFrame>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="45%" outerRadius="80%" data={data}>
          <PolarGrid stroke="var(--color-border)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: 'var(--color-text-secondary)', fontSize: 12, fontWeight: 700 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 'auto']}
            tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }}
          />
          <Radar
            name={nameA}
            dataKey="A"
            stroke="#EF4444"
            fill="#EF4444"
            fillOpacity={0.3}
          />
          <Radar
            name={nameB}
            dataKey="B"
            stroke="#3B82F6"
            fill="#3B82F6"
            fillOpacity={0.3}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            wrapperStyle={{ fontSize: '12px', fontFamily: "'Sora', sans-serif", fontWeight: 700 }}
          />
          </RadarChart>
        </ResponsiveContainer>
      </ChartFrame>
    </RadarCard>
  );
};

export default CompareRadar;
