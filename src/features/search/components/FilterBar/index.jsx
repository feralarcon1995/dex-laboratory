import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Container,
  ToggleButton,
  ActiveBadgeCount,
  CollapsibleSection,
  FilterRow,
  FilterGroup,
  GroupLabel,
  TypesGrid,
  TypeChip,
  TypeDot,
  GenerationRow,
  GenButton,
  ClearAllButton,
  Divider
} from './FilterBar.styles';

const ALL_TYPES = [
  'normal', 'fire', 'water', 'grass', 'electric', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
];

const GENERATIONS_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const FilterBar = ({
  selectedTypes = [],
  selectedGeneration = '',
  onTypeToggle,
  onGenerationChange,
  onClear,
  activeFilterCount = 0
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, []);

  return (
    <Container ref={containerRef}>
      <ToggleButton
        onClick={() => setIsOpen(!isOpen)}
        $isOpen={isOpen}
        aria-expanded={isOpen}
        whileTap={{ scale: 0.97 }}
        type="button"
      >
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
        Filters
        {activeFilterCount > 0 && (
          <ActiveBadgeCount
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            {activeFilterCount}
          </ActiveBadgeCount>
        )}
        <svg className="chevron" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </ToggleButton>

      <AnimatePresence>
        {isOpen && (
          <CollapsibleSection
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'tween', duration: 0.22, ease: 'easeInOut' }}
          >
            <FilterRow>
              {/* Types section */}
              <FilterGroup>
                <GroupLabel>Type</GroupLabel>
                <TypesGrid>
                  {ALL_TYPES.map((type) => {
                    const isActive = selectedTypes.includes(type);
                    return (
                      <TypeChip
                        key={type}
                        $isActive={isActive}
                        $type={type}
                        onClick={() => onTypeToggle(type)}
                        aria-label={`Filter by type ${type}`}
                        aria-pressed={isActive}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.93 }}
                        type="button"
                      >
                        <TypeDot $type={type} />
                        {type}
                      </TypeChip>
                    );
                  })}
                </TypesGrid>
              </FilterGroup>

              <Divider />

              {/* Generation section */}
              <FilterGroup $compact>
                <GroupLabel>Generation</GroupLabel>
                <GenerationRow>
                  {GENERATIONS_LIST.map((gen) => {
                    const isActive = selectedGeneration === gen.toString();
                    return (
                      <GenButton
                        key={gen}
                        $isActive={isActive}
                        onClick={() => onGenerationChange(isActive ? '' : gen.toString())}
                        aria-label={`Generation ${gen}`}
                        aria-pressed={isActive}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.93 }}
                        type="button"
                      >
                        {gen}
                      </GenButton>
                    );
                  })}
                </GenerationRow>
              </FilterGroup>
            </FilterRow>

            {activeFilterCount > 0 && (
              <ClearAllButton
                onClick={onClear}
                aria-label="Clear all filters"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                whileTap={{ scale: 0.95 }}
                type="button"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Clear all filters
              </ClearAllButton>
            )}
          </CollapsibleSection>
        )}
      </AnimatePresence>
    </Container>
  );
};

export default FilterBar;