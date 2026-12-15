import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const buildDir = path.join(rootDir, 'build');
const html = await readFile(path.join(buildDir, 'index.html'), 'utf8');

const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1].replace(/<[^>]*>/g, '').trim();
if (heading !== 'João Victor Souza' || !/href="https:\/\/wa\.me\/\d+">[^<]+<\/a>/.test(html)) {
  throw new Error('A home precisa apresentar o nome e um link de WhatsApp antes de carregar o JavaScript.');
}

const portrait = html.match(/<img\b[^>]*hero-portrait\.webp[^>]*>/)?.[0];
const candidates = portrait?.match(/srcset="([^"]+)"/)?.[1].split(',') ?? [];
if (!portrait?.includes('fetchpriority="high"') || !portrait.includes('sizes=') || candidates.length < 2) {
  throw new Error('A foto da home precisa estar no HTML inicial com alta prioridade e tamanhos responsivos.');
}
for (const candidate of candidates) {
  const [url] = candidate.trim().split(/\s+/);
  await stat(path.join(buildDir, url));
}

if (html.includes('UA-137534207-1') || html.includes('googletagmanager.com/gtag')) {
  throw new Error('O build voltou a carregar o Google Universal Analytics descontinuado.');
}

const polyfillPosition = html.indexOf('Array.prototype.at');
const entryMatch = html.match(/<script type="module"[^>]+src="([^"]+)"/);

if (polyfillPosition === -1 || !entryMatch || polyfillPosition > html.indexOf(entryMatch[0])) {
  throw new Error('O polyfill de Array.prototype.at precisa preceder o bundle principal.');
}

const entryUrl = new URL(entryMatch[1], 'https://joaovictorsouza.dev');
const entryPath = path.join(buildDir, entryUrl.pathname.slice(1));
const { size } = await stat(entryPath);
const maxEntryBytes = 320_000;

if (size > maxEntryBytes) {
  throw new Error(
    `Bundle de entrada com ${(size / 1024).toFixed(1)} KiB; limite: ${(maxEntryBytes / 1024).toFixed(1)} KiB.`,
  );
}

console.log(`Performance budget OK: bundle de entrada ${(size / 1024).toFixed(1)} KiB.`);
