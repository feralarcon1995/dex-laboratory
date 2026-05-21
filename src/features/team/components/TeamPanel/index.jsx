import React from 'react';
import { useFavorites } from '../../../../hooks/useFavorites';
import Badge from '../../../../components/common/Badge';
import {
  PanelContainer,
  HeaderRow,
  PanelTitle,
  ScoreBadge,
  Section,
  SectionTitle,
  MatrixGrid,
  MatrixCell,
  CellValue,
  BadgeList,
  DiagnosisText
} from './TeamPanel.styles';

const typeMatchups = {
  normal: { weaknesses: ['fighting'], resistances: [], immunities: ['ghost'] },
  fire: { weaknesses: ['water', 'ground', 'rock'], resistances: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'], immunities: [] },
  water: { weaknesses: ['grass', 'electric'], resistances: ['fire', 'water', 'ice', 'steel'], immunities: [] },
  grass: { weaknesses: ['fire', 'ice', 'poison', 'flying', 'bug'], resistances: ['water', 'grass', 'electric', 'ground'], immunities: [] },
  electric: { weaknesses: ['ground'], resistances: ['electric', 'flying', 'steel'], immunities: [] },
  ice: { weaknesses: ['fire', 'fighting', 'rock', 'steel'], resistances: ['ice'], immunities: [] },
  fighting: { weaknesses: ['flying', 'psychic', 'fairy'], resistances: ['bug', 'rock', 'dark'], immunities: [] },
  poison: { weaknesses: ['ground', 'psychic'], resistances: ['grass', 'fighting', 'poison', 'bug', 'fairy'], immunities: [] },
  ground: { weaknesses: ['water', 'grass', 'ice'], resistances: ['poison', 'rock'], immunities: ['electric'] },
  flying: { weaknesses: ['electric', 'ice', 'rock'], resistances: ['grass', 'fighting', 'bug'], immunities: ['ground'] },
  psychic: { weaknesses: ['bug', 'ghost', 'dark'], resistances: ['fighting', 'psychic'], immunities: [] },
  bug: { weaknesses: ['fire', 'flying', 'rock'], resistances: ['grass', 'fighting', 'ground'], immunities: [] },
  rock: { weaknesses: ['water', 'grass', 'fighting', 'ground', 'steel'], resistances: ['normal', 'fire', 'poison', 'flying'], immunities: [] },
  ghost: { weaknesses: ['ghost', 'dark'], resistances: ['poison', 'bug'], immunities: ['normal', 'fighting'] },
  dragon: { weaknesses: ['ice', 'dragon', 'fairy'], resistances: ['fire', 'water', 'grass', 'electric'], immunities: [] },
  dark: { weaknesses: ['fighting', 'bug', 'fairy'], resistances: ['ghost', 'dark'], immunities: ['psychic'] },
  steel: { weaknesses: ['fire', 'fighting', 'ground'], resistances: ['normal', 'grass', 'ice', 'flying', 'psychic', 'bug', 'rock', 'dragon', 'steel', 'fairy'], immunities: ['poison'] },
  fairy: { weaknesses: ['poison', 'steel'], resistances: ['fighting', 'bug', 'dark'], immunities: ['dragon'] }
};

const allTypes = Object.keys(typeMatchups);

export const TeamPanel = () => {
  const { members } = useFavorites();

  if (members.length === 0) {
    return (
      <PanelContainer
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <HeaderRow>
          <PanelTitle>Competitive Analysis</PanelTitle>
        </HeaderRow>
        <DiagnosisText>Add Pokémon to your team to start the competitive type and coverage analysis.</DiagnosisText>
      </PanelContainer>
    );
  }

  const uniqueTypes = new Set();
  const typeCounts = allTypes.reduce((acc, t) => {
    acc[t] = { weak: 0, resist: 0, immune: 0 };
    return acc;
  }, {});

  members.forEach((pokemon) => {
    const rawTypes = pokemon.types || [];
    const pokemonTypes = rawTypes.map((t) => {
      if (typeof t === 'string') return t;
      return t.type?.name || '';
    }).filter(Boolean);

    pokemonTypes.forEach((t) => uniqueTypes.add(t));

    allTypes.forEach((attackType) => {
      let multiplier = 1.0;

      pokemonTypes.forEach((defendType) => {
        const match = typeMatchups[defendType];
        if (!match) return;

        if (match.weaknesses.includes(attackType)) multiplier *= 2.0;
        else if (match.resistances.includes(attackType)) multiplier *= 0.5;
        else if (match.immunities.includes(attackType)) multiplier *= 0.0;
      });

      if (multiplier > 1.0) typeCounts[attackType].weak += 1;
      else if (multiplier === 0.0) typeCounts[attackType].immune += 1;
      else if (multiplier < 1.0) typeCounts[attackType].resist += 1;
    });
  });

  const matrix = allTypes.map((t) => {
    const counts = typeCounts[t];
    const net = counts.weak - counts.resist - 2 * counts.immune;
    return { type: t, weak: counts.weak, resist: counts.resist, immune: counts.immune, net };
  });

  const vulnerabilities = matrix.filter((m) => m.weak >= 2 && m.resist === 0 && m.immune === 0).map((m) => m.type);
  const immunities = matrix.filter((m) => m.immune >= 1).map((m) => m.type);

  let scoreValue = 60;
  scoreValue += uniqueTypes.size * 5;
  scoreValue += immunities.length * 4;
  scoreValue -= vulnerabilities.length * 6;
  const score = Math.max(0, Math.min(100, scoreValue));

  let grade = 'C';
  if (score >= 90) grade = 'S';
  else if (score >= 75) grade = 'A';
  else if (score >= 60) grade = 'B';

  const getDiagnosisMessage = () => {
    if (grade === 'S') return 'Outstanding! Your team has perfect type synergy, great offensive variety, and excellent defensive coverage.';
    if (grade === 'A') return 'Excellent type balance. Strong immunities and resistances with very few shared weaknesses left uncovered.';
    if (grade === 'B') return 'Solid team, but there\'s room to improve. Consider swapping a member to cover shared weaknesses or add more variety.';
    return 'Your squad is highly vulnerable to certain elemental types. Diversify your types to avoid getting swept by a single Pokémon.';
  };

  return (
    <PanelContainer
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <HeaderRow>
        <PanelTitle>Competitive Analysis</PanelTitle>
        <ScoreBadge $grade={grade}>{grade}</ScoreBadge>
      </HeaderRow>

      <Section>
        <SectionTitle>Overall Status</SectionTitle>
        <DiagnosisText>{getDiagnosisMessage()}</DiagnosisText>
      </Section>

      {vulnerabilities.length > 0 && (
        <Section>
          <SectionTitle>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            Critical Weaknesses ({vulnerabilities.length})
          </SectionTitle>
          <DiagnosisText>Attack types that deal double damage to 2 or more members, with no one on your team resisting or nullifying them:</DiagnosisText>
          <BadgeList>
            {vulnerabilities.map((t) => (
              <Badge key={t} type={t} />
            ))}
          </BadgeList>
        </Section>
      )}

      {immunities.length > 0 && (
        <Section>
          <SectionTitle>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Immunities ({immunities.length})
          </SectionTitle>
          <BadgeList>
            {immunities.map((t) => (
              <Badge key={t} type={t} />
            ))}
          </BadgeList>
        </Section>
      )}

      <Section>
        <SectionTitle>Defensive Coverage Matrix</SectionTitle>
        <DiagnosisText>Net impact of each attack type against your team — positive values indicate general weakness, negative values indicate resistance:</DiagnosisText>
        <MatrixGrid>
          {matrix.map((m) => (
            <MatrixCell key={m.type}>
              <Badge type={m.type} size="sm" />
              <CellValue $val={m.net}>
                {m.net > 0 ? `+${m.net}` : m.net}
              </CellValue>
            </MatrixCell>
          ))}
        </MatrixGrid>
      </Section>
    </PanelContainer>
  );
};

export default TeamPanel;