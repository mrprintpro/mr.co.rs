import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = 'www.mr.co.rs';
const KEY = 'd9ed350b05414eb4a07759928c5401aa';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(__dirname, 'sitemap.xml');

function getUrlsFromSitemap() {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1].trim()).filter(Boolean);
}

async function submitIndexNow() {
  const urlList = getUrlsFromSitemap();
  if (!urlList.length) {
    throw new Error('No URLs found in sitemap.xml');
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to IndexNow for ${HOST}...`);

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const text = await response.text();
  console.log(`Status: ${response.status} ${response.statusText}`);
  if (text) {
    console.log(`Response: ${text}`);
  }
  if (!response.ok) {
    process.exitCode = 1;
  }
}

submitIndexNow().catch((err) => {
  console.error('IndexNow submission failed:', err.message);
  process.exit(1);
});
