import React from 'react';
import { Helmet } from 'react-helmet-async';

export const PageSEO = ({ title, description, image, url, type = 'website' }) => {
  const baseTitle = `${title} | Dex Laboratory`;
  const defaultImage = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png';
  const defaultUrl = window.location.origin;

  const currentImage = image || defaultImage;
  const currentUrl = url || `${defaultUrl}${window.location.pathname}`;

  return (
    <Helmet>
      <title>{baseTitle}</title>
      <meta name="description" content={description} />

      <meta property="og:title" content={baseTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={currentImage} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content={type} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={baseTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={currentImage} />

      <link rel="canonical" href={currentUrl} />
      <meta name="robots" content="index, follow" />
    </Helmet>
  );
};

  export default PageSEO;
