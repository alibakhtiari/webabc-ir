import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const HOST = "webabc.ir";
const KEY = "a80a679f84dbefed20bf85a111725390";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const rootDir = process.cwd();

function readCanonicalSitemapUrls() {
  const distDir = path.join(rootDir, "dist");
  if (!fs.existsSync(distDir)) {
    throw new Error(
      "dist/ not found. Run `npm run build` before submitting to IndexNow.",
    );
  }
  const files = fs
    .readdirSync(distDir)
    .filter(
      (f) =>
        f.startsWith("sitemap-") &&
        f.endsWith(".xml") &&
        f !== "sitemap-index.xml",
    );
  const urls = new Set();
  for (const file of files) {
    const xml = fs.readFileSync(path.join(distDir, file), "utf8");
    for (const match of xml.matchAll(
      /<loc>(https:\/\/webabc\.ir\/[^<]+)<\/loc>/g,
    )) {
      const u = match[1].trim();
      // Exclude root geo-302, 404 routes, and .md alternate representations
      if (u === `https://${HOST}/` || u.includes("/404") || u.endsWith(".md"))
        continue;
      urls.add(u);
    }
  }
  return [...urls].sort();
}

function getChangedKeysFromGit() {
  try {
    const diff = execSync(
      "git diff HEAD~1 HEAD -- src/generated/sitemap-lastmod.json",
      {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "ignore"],
      },
    );
    const changed = new Set();
    for (const m of diff.matchAll(/^\+\s*"([^"_][^"]*)"\s*:/gm)) {
      changed.add(`https://${HOST}/${m[1]}`);
    }
    return changed;
  } catch {
    return new Set();
  }
}

function filterUrls(allUrls, args) {
  if (args.includes("--all")) return allUrls;

  const sinceIdx = args.indexOf("--since");
  if (sinceIdx !== -1 && args[sinceIdx + 1]) {
    const sinceDate = args[sinceIdx + 1];
    const lastmodPath = path.join(
      rootDir,
      "src/generated/sitemap-lastmod.json",
    );
    if (fs.existsSync(lastmodPath)) {
      const lastmod = JSON.parse(fs.readFileSync(lastmodPath, "utf8"));
      return allUrls.filter((u) => {
        const key = u.replace(`https://${HOST}/`, "");
        return (lastmod[key] || "") >= sinceDate;
      });
    }
  }

  const gitChanged = getChangedKeysFromGit();
  if (gitChanged.size > 0) {
    return allUrls.filter((u) => gitChanged.has(u));
  }

  return allUrls;
}

async function main() {
  const args = process.argv.slice(2);
  const isDryRun = args.includes("--dry-run");

  const keyFile = path.join(rootDir, "public", `${KEY}.txt`);
  if (
    !fs.existsSync(keyFile) ||
    fs.readFileSync(keyFile, "utf8").trim() !== KEY
  ) {
    throw new Error(
      `IndexNow key file missing or mismatched at public/${KEY}.txt`,
    );
  }

  const allUrls = readCanonicalSitemapUrls();
  const urlList = filterUrls(allUrls, args);

  if (urlList.length === 0) {
    console.log("[IndexNow] No changed canonical URLs to submit.");
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(
    `[IndexNow] Prepared ${urlList.length} canonical URLs (out of ${allUrls.length} in sitemap).`,
  );

  if (isDryRun) {
    console.log(`[IndexNow Dry Run] Endpoint: POST ${ENDPOINT}`);
    console.log(`[IndexNow Dry Run] Key location: ${KEY_LOCATION}`);
    console.log(`[IndexNow Dry Run] Sample URLs:`, urlList.slice(0, 5));
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (response.status === 200 || response.status === 202) {
    console.log(
      `[IndexNow] Submitted ${urlList.length} URLs -> HTTP ${response.status} OK.`,
    );
  } else {
    const body = await response.text().catch(() => "");
    throw new Error(
      `[IndexNow] Submission failed with HTTP ${response.status}: ${body}`,
    );
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
