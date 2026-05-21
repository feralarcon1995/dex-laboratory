import React from 'react';
import { motion } from 'framer-motion';
import ProgressBar from '../../../../components/common/ProgressBar';
import {
  getStatColor,
  getStatPercentage,
  calculateTotalStats,
  formatStatName
} from '../../../../utils/statHelpers';
import {
  StatsContainer,
  StatRow,
  StatName,
  StatValue,
  TotalContainer,
  TotalLabel,
  TotalValue,
  TotalBarTrack,
  TotalBarFill
} from './PokemonStats.styles';

export const PokemonStats = ({ stats = [] }) => {
  const total = calculateTotalStats(stats);
  const maxTotal = 6 * 255;
  const totalPercentage = Math.min((total / 900) * 100, 100);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 }
    }
  };

  return (
    <StatsContainer
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      role="list"
      aria-label="Base stats"
    >
      {stats.map((s, index) => {
        const value = s.base_stat || s.value || 0;
        const name = s.stat?.name || s.name || '';
        const percentage = getStatPercentage(value);
        const color = getStatColor(value);

        return (
          <StatRow
            key={name}
            variants={itemVariants}
            role="listitem"
          >
            <StatName>{formatStatName(name)}</StatName>
            <StatValue>{value}</StatValue>
            <ProgressBar
              value={percentage}
              color={color}
              height="8px"
                aria-label={`${formatStatName(name)} stat value ${value}`}
            />
          </StatRow>
        );
      })}

      <TotalContainer variants={itemVariants}>
        <TotalLabel>Total</TotalLabel>
        <TotalValue>{total}</TotalValue>
        <TotalBarTrack>
          <TotalBarFill
            initial={{ width: 0 }}
            animate={{ width: `${totalPercentage}%` }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
          />
        </TotalBarTrack>
      </TotalContainer>
    </StatsContainer>
  );
};

export default PokemonStats;
