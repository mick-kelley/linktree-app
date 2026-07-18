import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Michael Kelley link tree", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Michael G\. Kelley \| Links<\/title>/i);
  assert.match(html, /<h1[^>]*>Michael G\. Kelley<\/h1>/i);
  assert.match(html, /src="\/mgk-monogram\.png"/);
  assert.match(html, /alt="Michael G\. Kelley monogram"/);
  assert.doesNotMatch(html, /Calm, grounded wisdom/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/michaelgkelley/);
  assert.match(
    html,
    /mailto:michael\.g\.kelley@outlook\.com\?subject=Connecting%20with%20Michael%20G\.%20Kelley/,
  );
  assert.match(
    html,
    /mailto:mike@aicfo\.co\?subject=Connecting%20with%20Michael%20G\.%20Kelley/,
  );
  assert.match(html, /https:\/\/calendly\.com\/aicfo\/30min/);
  assert.doesNotMatch(
    html,
    /Professional profile|Personal email|aiCFO email|Calendly, 30 minutes/,
  );
  assert.doesNotMatch(html, /link-detail/);
  assert.doesNotMatch(html, /facebook\.com|twitter\.com|x\.com/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("keeps starter preview code removed", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /export const metadata:\s*Metadata/);
  assert.match(page, /Michael G\. Kelley/);
  assert.match(page, /mgk-monogram\.png/);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview|_sites-preview/);
  assert.match(layout, /title:\s*"Michael G\. Kelley \| Links"/);
  assert.doesNotMatch(layout, /codex-preview|_sites-preview|Starter Project/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
