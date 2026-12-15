// Single source of truth for the site owner / data controller.
// Used by the imprint (/imprint) and privacy policy (/privacy) pages.
export const CONTROLLER = {
  name: 'Johannes Homeier',
  // Business address (c/o), so no private home address is published.
  careOf: 'c/o COCENTER',
  street: 'Koppoldstr. 1',
  postalCode: '86551',
  city: 'Aichach',
  country: 'Germany',
  // Where I'm based, shown as "Location" (not part of the postal address).
  location: 'Regensburg',
  email: 'hello@johanneshomeier.com',
  vatId: 'DE459970906',
};

// Shown as the "last updated" status on the privacy policy.
export const LEGAL_UPDATED = '15 December 2026';

/** Same date as LEGAL_UPDATED, for <lastmod> and structured data. */
export const LEGAL_UPDATED_ISO = '2026-12-15';
