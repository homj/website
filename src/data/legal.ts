// Single source of truth for the site owner / data controller.
// Used by the imprint (/imprint) and privacy policy (/privacy) pages.
// The postal address is a c/o business address, not where he lives or works:
// for that, use LOCATION below.
export const CONTROLLER = {
  name: 'Johannes Homeier',
  careOf: 'c/o COCENTER',
  street: 'Koppoldstr. 1',
  postalCode: '86551',
  city: 'Aichach',
  country: 'Germany',
  // Joined at build time so this (public) source file holds no harvestable
  // "user@domain" string. The pages only ship it encoded: see components/Email.astro.
  email: ['hello', 'johanneshomeier.com'].join('@'),
  vatId: 'DE459970906',
};

/** Where he is based ("Location: ..."). Independent of the legal address above. */
export const LOCATION = {
  city: 'Regensburg',
  country: 'Germany',
};

// Shown as the "last updated" status on the privacy policy.
export const LEGAL_UPDATED = '9 December 2026';

/** Same date as LEGAL_UPDATED, for <lastmod> and structured data. */
export const LEGAL_UPDATED_ISO = '2026-12-09';
