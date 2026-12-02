/**
 * Writes the repo guides as Sanity documents, one per line, for
 * `sanity dataset import <file> production` (docs/superpowers/specs/2026-12-02-guides-in-sanity.md).
 * Covers are attached by the import from public/images/guides.
 *
 *   pnpm exec tsx scripts/export-guides-to-sanity.ts <output.ndjson>
 *
 * Run once. Importing twice creates a second copy of every guide; the script stops if the
 * output file already exists.
 */
import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { repoGuidesToSanity } from '../src/lib/guides/sanity-export';

const output = process.argv[2];
if (!output) throw new Error('Usage: tsx scripts/export-guides-to-sanity.ts <output.ndjson>');
if (existsSync(output)) throw new Error(`${output} already exists`);

const publicDir = resolve(import.meta.dirname, '..', 'public');
const documents = repoGuidesToSanity((cover) => ({
  _type: 'image',
  alt: cover.alt,
  // Uploaded and replaced by an asset reference during `sanity dataset import`.
  _sanityAsset: `image@${pathToFileURL(resolve(publicDir, `.${cover.src}`)).href}`,
}));
writeFileSync(output, `${documents.map((doc) => JSON.stringify(doc)).join('\n')}\n`);
console.log(`${documents.length} documents written to ${output}`);
