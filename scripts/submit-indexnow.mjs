
const SITE_URL = "https://www.mashventures.in";
const API_URL = "https://api.indexnow.org/indexnow";

const KEY = "d2de38a2307a0d9d45dd3ce88750f8cf";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;

async function main() {
  console.log("Fetching sitemap:", SITEMAP_URL);

  const sitemapResponse = await fetch(SITEMAP_URL);

  if (!sitemapResponse.ok) {
    throw new Error(`Sitemap request failed: HTTP ${sitemapResponse.status}`);
  }

  const sitemap = await sitemapResponse.text();

  const urls = [
    ...sitemap.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g),
  ].map((match) => match[1].trim());

  if (urls.length === 0) {
    throw new Error("No URLs were found in the sitemap.");
  }

  for (const url of urls) {
    const parsedUrl = new URL(url);

    if (parsedUrl.host !== "www.mashventures.in") {
      throw new Error(`Unexpected sitemap URL host: ${parsedUrl.host}`);
    }
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({
      host: "www.mashventures.in",
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls,
    }),
  });

  const responseText = await response.text();

  if (response.status === 200 || response.status === 202) {
    console.log(`IndexNow accepted the submission: HTTP ${response.status}`);
    console.log("This confirms submission, not search-engine indexing.");
    return;
  }

  throw new Error(
    `IndexNow submission failed: HTTP ${response.status} ${responseText}`
  );
}

main().catch((error) => {
  console.error("IndexNow error:", error.message);
  process.exitCode = 1;
});
