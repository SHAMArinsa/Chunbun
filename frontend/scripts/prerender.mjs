/* Runs after the two Vite builds (see "build" in package.json).
   Writes a finished HTML file for every page, plus 404.html, sitemap.xml and
   llms.txt, then checks the result. Any problem stops the build. */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverBuild = path.join(root, "dist-ssr");

const { render, pageSource, indexablePaths, unlistedPaths, hiddenPaths, redirects, llmsText, SITE_URL } = await import(
  pathToFileURL(path.join(serverBuild, "entry-server.js"))
);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const problems = [];

/* Which built files each page needs, so the browser can fetch them together. */
const manifest = JSON.parse(await readFile(path.join(dist, ".vite", "manifest.json"), "utf8"));
const filesFor = (key, found = new Set()) => {
  if (found.has(key)) return found;
  found.add(key);
  for (const next of manifest[key].imports || []) filesFor(next, found);
  return found;
};
const alreadyLoaded = filesFor("index.html");
function pageFiles(url) {
  const source = pageSource(url);
  if (!manifest[source]) throw new Error(`${url}: ${source} is not in the build`);
  return [...filesFor(source)].filter((key) => !alreadyLoaded.has(key)).map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}">`);
}

/* React puts <title>, <meta> and <link> before the page body when there is no
   <head> to put them in. Move them into the real one. */
function splitHead(markup) {
  const head = [];
  let rest = markup;
  for (let match; (match = rest.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)/)); ) {
    head.push(match[0].replace(/^<(\w+)/, "<$1 data-page-head"));
    rest = rest.slice(match[0].length);
  }
  return { head: head.join("\n  "), body: rest };
}

function buildPage(url, dataPath = url) {
  const { head, body } = splitHead(render(url));
  return template
    .replace("<!--page-head-->", () => [head, ...pageFiles(url)].join("\n  "))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${dataPath}">${body}</div>`);
}

const seen = { title: new Map(), description: new Map() };
function check(url, html, indexable) {
  const fail = (text) => problems.push(`${url}: ${text}`);
  const count = (pattern) => (html.match(pattern) || []).length;
  if (count(/<title/g) !== 1) fail("needs exactly one title");
  if (count(/<h1[\s>]/g) !== 1) fail(`has ${count(/<h1[\s>]/g)} H1 headings`);
  if (!indexable) {
    if (!html.includes('content="noindex, follow"')) fail("should be noindex");
    return;
  }
  if (html.includes("noindex")) fail("should be indexable but is marked noindex");
  if (!html.includes(`rel="canonical" href="${SITE_URL}${url}"`)) fail("canonical is missing or wrong");
  const values = { title: html.match(/<title[^>]*>([^<]*)/)?.[1], description: html.match(/name="description" content="([^"]*)"/)?.[1] };
  for (const [kind, value] of Object.entries(values)) {
    if (!value) fail(`no ${kind}`);
    else if (seen[kind].has(value)) fail(`same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, url);
  }
}

const pages = new Map();
for (const url of [...indexablePaths, ...unlistedPaths]) pages.set(url, true);
for (const url of hiddenPaths) pages.set(url, false);

for (const [url, indexable] of pages) {
  const html = buildPage(url);
  check(url, html, indexable);
  const folder = path.join(dist, url);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "index.html"), html);
}

const notFound = buildPage("/404", "*");
check("/404", notFound, false);
await writeFile(path.join(dist, "404.html"), notFound);

const urls = indexablePaths.map((url) => `  <url><loc>${SITE_URL}${url}</loc></url>`).join("\n");
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
await writeFile(path.join(dist, "llms.txt"), llmsText());

/* Optional local check: wording that must not appear on a page. The list is
   not uploaded, so this runs only where the file exists.
   /capture-expert is a separate product page and is not checked. */
const heldList = await readFile(path.join(root, "held-phrases.local.json"), "utf8").catch(() => "{}");
const banned = Object.values(JSON.parse(heldList)).flat();
console.log(banned.length ? `Checking ${banned.length} held phrases` : "No local list of held phrases");
const visible = (html) => html.replace(/<style[\s\S]*?<\/style>/g, "").replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("<!-- -->", "");
for (const url of pages.keys()) {
  if (unlistedPaths.includes(url)) continue;
  const text = visible(await readFile(path.join(dist, url, "index.html"), "utf8"));
  for (const phrase of banned) if (text.includes(phrase)) problems.push(`${url}: shows held wording "${phrase}"`);
}

/* Internal links must lead to a real page, not to a redirect or a 404. */
for (const url of pages.keys()) {
  const html = await readFile(path.join(dist, url, "index.html"), "utf8");
  for (const [, href] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)) {
    const target = href.replace(/[?#].*$/, "") || "/";
    if (!pages.has(target)) problems.push(`${url}: link to ${target}, which is not a page`);
  }
}

const config = JSON.parse(await readFile(path.join(root, "vercel.json"), "utf8"));
const hosted = Object.fromEntries(config.redirects.map(({ source, destination }) => [source, destination]));
for (const source of new Set([...Object.keys(redirects), ...Object.keys(hosted)])) {
  if (redirects[source] !== hosted[source]) problems.push(`vercel.json: redirect for ${source} should be ${redirects[source] ?? "removed"}`);
  if (redirects[source] && !pages.has(redirects[source])) problems.push(`vercel.json: ${source} redirects to a missing page`);
}

await rm(serverBuild, { recursive: true, force: true });
await rm(path.join(dist, ".vite"), { recursive: true, force: true });

if (problems.length) {
  console.error(`\nPage checks failed:\n${[...new Set(problems)].map((text) => `  - ${text}`).join("\n")}\n`);
  process.exit(1);
}
console.log(`Built ${pages.size} pages (${indexablePaths.length} in the sitemap), 404.html, sitemap.xml and llms.txt`);
