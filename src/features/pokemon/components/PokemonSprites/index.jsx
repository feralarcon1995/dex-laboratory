import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  SpritesContainer,
  MainImageWrapper,
  MainSprite,
  ShinyBadge,
  ThumbnailsGrid,
  Thumbnail
} from './PokemonSprites.styles';

export const PokemonSprites = ({ sprites = {}, name = '' }) => {
  const spriteKeys = [
    { key: 'front_default', label: 'Front' },
    { key: 'back_default', label: 'Back' },
    { key: 'front_shiny', label: 'Front Shiny' },
    { key: 'back_shiny', label: 'Back Shiny' }
  ];

  const availableSprites = spriteKeys
    .map((item) => ({
      ...item,
      url: sprites[item.key]
    }))
    .filter((item) => !!item.url);

  const [activeKey, setActiveKey] = useState(availableSprites[0]?.key || '');

  useEffect(() => {
    if (availableSprites[0]?.key && !activeKey) {
      setActiveKey(availableSprites[0].key);
    }
  }, [sprites, activeKey, availableSprites]);

  if (availableSprites.length === 0) {
    return null;
  }

  const activeSprite = availableSprites.find((s) => s.key === activeKey) || availableSprites[0];
  const isShiny = activeKey.includes('shiny');

  return (
    <SpritesContainer>
      <MainImageWrapper>
        <AnimatePresence mode="wait">
          {isShiny && (
            <ShinyBadge
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              ★ Shiny
            </ShinyBadge>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <MainSprite
            key={activeSprite.key}
            src={activeSprite.url}
            alt={`${name} - ${activeSprite.label} view`}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2 }}
          />
        </AnimatePresence>
      </MainImageWrapper>

      <ThumbnailsGrid>
        {availableSprites.map((sprite) => (
          <Thumbnail
            key={sprite.key}
            $isActive={activeKey === sprite.key}
            onClick={() => setActiveKey(sprite.key)}
            aria-label={`View ${name} ${sprite.label}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
          >
            <img src={sprite.url} alt={`${name} thumbnail ${sprite.label}`} />
          </Thumbnail>
        ))}
      </ThumbnailsGrid>
    </SpritesContainer>
  );
};

export default PokemonSprites;
