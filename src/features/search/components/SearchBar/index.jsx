import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Spinner } from '../../../../components/common/Spinner';
import Combobox from '../../../../components/common/Combobox';
import {
  SearchCard,
  SearchHeader,
  SearchLabel,
  SearchHint,
  SearchBody,
  Input,
  ActionWrapper,
  ClearButton
} from './SearchBar.styles';

export const SearchBar = ({
  value,
  onChange,
  onClear,
  onSelect,
  options,
  isLoading = false,
  label = 'Search Pok\u00e9mon',
  hint = 'Type a name or ID and pick from the suggestions.',
  placeholder = 'Search Pokémon by name or number...',
  ...props
}) => {
  return (
    <SearchCard
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      {...props}
    >
      <SearchHeader>
        <SearchLabel>{label}</SearchLabel>
        <SearchHint>{hint}</SearchHint>
      </SearchHeader>

      <SearchBody>
        {options && options.length > 0 ? (
          <Combobox
            options={options}
            value={value}
            onChange={(v) => onChange({ target: { value: v } })}
            onSelect={(item) =>
              onSelect ? onSelect(item) : onChange({ target: { value: item.name } })
            }
            onClear={onClear}
            placeholder={placeholder}
          />
        ) : (
          <Input
            type="text"
            role="searchbox"
            aria-label="Search Pokémon"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
          />
        )}

        <ActionWrapper>
          {isLoading && <Spinner size="sm" color="var(--color-text-muted)" />}
          <AnimatePresence>
            {value && !isLoading && !options?.length && (
              <ClearButton
                onClick={onClear}
                aria-label="Clear search"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.15 }}
                whileTap={{ scale: 0.85 }}
                type="button"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </ClearButton>
            )}
          </AnimatePresence>
        </ActionWrapper>
      </SearchBody>
    </SearchCard>
  );
};

export default SearchBar;