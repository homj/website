// Pins the Vercel Functions runtime to the Node.js major that ran the build.
//
// @astrojs/vercel 7.x (the last line that supports Astro 4) only knows Node 18
// and 20. On any newer Node it writes `nodejs18.x` into every .vc-config.json,
// and Vercel has retired both 18 and 20, so new deployments would be rejected.
// Upgrading the adapter means upgrading Astro, so until then we rewrite the
// runtime here, after `astro build`.
//
// The build's Node major comes from `engines.node` in package.json on Vercel,
// so this keeps the function runtime and the build in step.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const FUNCTIONS = '.vercel/output/functions';
const SUPPORTED = ['22', '24', '26'];

const major = process.version.slice(1).split('.')[0];
if (!SUPPORTED.includes(major)) {
  throw new Error(
    `Node.js ${major} is not a Vercel Functions runtime (supported: ${SUPPORTED.join(', ')}). ` +
      'Build with the version in package.json engines.',
  );
}
const runtime = `nodejs${major}.x`;

const entries = await readdir(FUNCTIONS, { recursive: true });
const configs = entries.filter((p) => p.endsWith('.vc-config.json'));
if (configs.length === 0) throw new Error(`No .vc-config.json found under ${FUNCTIONS}`);

for (const rel of configs) {
  const file = join(FUNCTIONS, rel);
  const config = JSON.parse(await readFile(file, 'utf8'));
  // Edge functions carry `runtime: "edge"`; leave them alone.
  if (!config.runtime?.startsWith('nodejs')) continue;
  config.runtime = runtime;
  await writeFile(file, JSON.stringify(config, null, '\t') + '\n');
  console.log(`[vercel-runtime] ${file}: ${runtime}`);
}
