// Reversible obfuscation for email addresses rendered into HTML (see
// components/Email.astro). This is not encryption: the point is that the page
// source holds no "user@domain" pattern for a harvester to match, while a
// browser running the page's script can still show the real address.

/** XOR key. Any short ASCII string works; changing it changes the encoded output. */
export const EMAIL_KEY = 'jh-imprint';

/** Encodes an address as hex of its UTF-8 bytes XOR-ed with `key`. Build time. */
export function encodeEmail(address: string, key: string = EMAIL_KEY): string {
  const bytes = new TextEncoder().encode(address);
  return Array.from(bytes, (b, i) => (b ^ key.charCodeAt(i % key.length)).toString(16).padStart(2, '0')).join('');
}

/** Reverses `encodeEmail`. Runs in the browser. Returns '' on malformed input. */
export function decodeEmail(hex: string, key: string = EMAIL_KEY): string {
  if (!key || !/^(?:[0-9a-f]{2})+$/i.test(hex)) return '';
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16) ^ key.charCodeAt(i % key.length);
  }
  return new TextDecoder().decode(bytes);
}
