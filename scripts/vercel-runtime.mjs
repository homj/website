// Pins every Vercel Function to the Node.js version the build ran on.
//
// @astrojs/vercel 7.x only knows Node 18 and 20: on any other version it
// silently writes `nodejs18.x` into each function's .vc-config.json. Vercel has
// discontinued both, so a deployment built that way fails. The adapter versions
// that know newer runtimes need Astro 5, so until that upgrade this script
// rewrites the runtime after `astro build` instead.
//
// Vercel builds on the version from `engines.node` in package.json, so the
// functions end up on that same version.

import { readdir, readFile, writeFile } from 'node:fs/promises';

const FUNCTIONS = '.vercel/output/functions';
const runtime = `nodejs${process.versions.node.split('.')[0]}.x`;

const configs = (await readdir(FUNCTIONS, { recursive: true }))
  .filter(f => f.endsWith('.vc-config.json'))
  .map(f => `${FUNCTIONS}/${f}`);
if (configs.length === 0) {
  throw new Error(`vercel-runtime: no .vc-config.json under ${FUNCTIONS} - the adapter's output shape changed.`);
}

for (const file of configs) {
  const config = JSON.parse(await readFile(file, 'utf8'));
  if (config.runtime?.startsWith('nodejs')) config.runtime = runtime;
  await writeFile(file, JSON.stringify(config, null, '\t'));
}
console.log(`vercel-runtime: ${configs.length} function(s) set to ${runtime}`);
