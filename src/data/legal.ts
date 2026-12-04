// Single source of truth for the site owner / data controller.
// Used by the imprint (/imprint) and privacy policy (/privacy) pages.
export const CONTROLLER = {
  name: 'Johannes Homeier',
  street: 'Brahmsstraße 14',
  postalCode: '93053',
  city: 'Regensburg',
  country: 'Germany',
  // Joined at build time so this (public) source file holds no harvestable
  // "user@domain" string. The pages only ship it encoded: see components/Email.astro.
  email: ['hello', 'johanneshomeier.com'].join('@'),
  vatId: 'DE459970906',
};

// Shown as the "last updated" status on the privacy policy.
export const LEGAL_UPDATED = '2 June 2026';

/** Same date as LEGAL_UPDATED, for <lastmod> and structured data. */
export const LEGAL_UPDATED_ISO = '2026-06-02';
