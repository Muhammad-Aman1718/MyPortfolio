// Tells Bing (and other IndexNow engines) which pages changed, so they crawl them soon.
// Run AFTER the deploy is live:
//   npm run indexnow                      -> submits every URL in the live sitemap
//   npm run indexnow -- <url> [<url>...]  -> submits only these URLs
//   add --dry-run to print the request without sending it
import { readdirSync } from "node:fs";

const SITE_URL = "https://muhammad-aman.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const urls = args.filter((a) => a !== "--dry-run");

const keyFile = readdirSync(new URL("../public/", import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("IndexNow key file (public/<32-hex>.txt) not found");
const key = keyFile.replace(".txt", "");

if (urls.length === 0) {
  const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  urls.push(...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
}

const body = { host: new URL(SITE_URL).host, key, keyLocation: `${SITE_URL}/${keyFile}`, urlList: urls };

if (dryRun) {
  console.log(JSON.stringify(body, null, 2));
} else {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText} (${urls.length} URLs)`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }
}
