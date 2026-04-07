import { Helmet } from 'react-helmet-async';
import { SITE } from '../../data/siteData';

export default function SEO({ title, description, path = '', image }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} — Full-Service Marketing & Growth Agency`;
  const desc = description || 'Jwils Strategy Consult helps brands grow, scale, and increase revenue through strategic marketing, content creation, and paid advertising. Based in Accra, Ghana.';
  const url = `${SITE.domain}${path}`;
  const ogImage = image || `${SITE.domain}/images/og-image.jpg`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content="marketing agency Ghana, brand strategy, social media management, paid advertising, content creation, Accra marketing, Jwils Strategy Consult" />
      <meta name="author" content="Jwils Strategy Consult" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_GH" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />

      {/* Geo */}
      <meta name="geo.region" content="GH" />
      <meta name="geo.placename" content="Accra" />
    </Helmet>
  );
}
