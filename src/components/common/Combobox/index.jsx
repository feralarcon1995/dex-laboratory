import React, { useState, useEffect, useRef } from 'react';
import {
  ComboboxWrapper,
  ComboboxInput,
  ClearButton,
  Dropdown,
  Item
} from './Combobox.styles';

export const Combobox = ({ options = [], value = '', onChange = () => {}, onSelect = () => {}, onClear = null, placeholder = '' }) => {
  const [query, setQuery] = useState(value || '');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const ref = useRef(null);

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  const filtered = (options || []).filter((o) => o.name.toLowerCase().includes((query || '').toLowerCase())).slice(0, 100);

  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleInput = (e) => {
    const v = e.target.value;
    setQuery(v);
    setOpen(true);
    setActiveIndex(-1);
    onChange(v);
  };

  const handleKeyDown = (e) => {
    if (!open) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[activeIndex]) selectItem(filtered[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const selectItem = (item) => {
    setQuery(item.name);
    setOpen(false);
    setActiveIndex(-1);
    onSelect(item);
    onChange(item.name);
  };

  const handleClear = () => {
    setQuery('');
    setOpen(false);
    setActiveIndex(-1);
    onChange('');
    if (onClear) onClear();
  };

  return (
    <ComboboxWrapper ref={ref}>
      <ComboboxInput
        type="text"
        value={query}
        placeholder={placeholder}
        onChange={handleInput}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        aria-autocomplete="list"
        role="combobox"
        aria-expanded={open}
      />

      {query && (
        <ClearButton type="button" onClick={handleClear} aria-label="Clear selection">
          ×
        </ClearButton>
      )}

      {open && filtered.length > 0 && (
        <Dropdown role="listbox">
          {filtered.map((opt, idx) => (
            <Item
              key={opt.id}
              onMouseDown={(e) => { e.preventDefault(); selectItem(opt); }}
              className={idx === activeIndex ? 'active' : ''}
            >
              {opt.name} <small style={{ float: 'right', opacity: 0.6 }}>#{opt.id}</small>
            </Item>
          ))}
        </Dropdown>
      )}
    </ComboboxWrapper>
  );
};

export default Combobox;
