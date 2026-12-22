import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  ARTICLE_BLOCKS,
  ARTICLE_CANONICAL,
  ARTICLE_DATE,
  ARTICLE_DESCRIPTION,
  ARTICLE_H1,
  ARTICLE_LAST_CHECKED,
  ARTICLE_MARKDOWN,
  ARTICLE_PATH,
  articleJsonLd,
  inlineText,
  type Block,
  type Inline,
} from "../app/resources/dry-herb-vaporizer-cold-weather/articleCopy.ts";

const forbiddenWeight = ["3", ".5"].join("");

function plain(inlines: Inline[]): string {
  return inlineText(inlines);
}

test("vaporizer cold-weather article keeps the exact heading, canonical, dateline, and one-sentence description", () => {
  assert.equal(ARTICLE_PATH, "/resources/dry-herb-vaporizer-cold-weather");
  assert.equal(ARTICLE_CANONICAL, "https://www.gascitycannabis.com/resources/dry-herb-vaporizer-cold-weather");
  assert.equal(ARTICLE_H1, "Dry Herb Vaporizer Cold Weather Guide: Keep Your Device Happy When Toronto Freezes");
  assert.equal(ARTICLE_LAST_CHECKED, "Last checked: 2026-12-16");
  assert.equal(ARTICLE_DATE, "2026-12-22");
  assert.ok(ARTICLE_DESCRIPTION.length <= 155);
  assert.equal((ARTICLE_DESCRIPTION.match(/\./g) || []).length, 1);
  assert.equal(ARTICLE_DESCRIPTION.endsWith("."), true);
  assert.equal(
    ARTICLE_DESCRIPTION,
    "Keep it warm in an inside pocket and let it come up to room temperature before you use or charge it.",
  );
  const intro = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "p" }> => {
    return block.type === "p" && !plain(block.inlines).startsWith("Last checked:");
  });
  assert.ok(intro);
  assert.equal(plain(intro.inlines).includes(ARTICLE_DESCRIPTION), true);
});

test("vaporizer cold-weather article renders the approved body and only the three internal links", () => {
  const headings = ARTICLE_BLOCKS.filter((block) => block.type === "h1" || block.type === "h2").map((block) => block.text);
  assert.deepEqual(headings, [
    "Dry Herb Vaporizer Cold Weather Guide: Keep Your Device Happy When Toronto Freezes",
    "Does cold weather affect a dry herb vaporizer?",
    "Why won't my vaporizer heat up in the cold, and is it safe to charge it right away?",
    "What should you do when you bring a cold vaporizer inside?",
    "Simple winter habits for your vaporizer",
    "Quick answers on dry herb vaporizer cold weather use",
    "Warm up on O'Connor",
  ]);

  const steps = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "ol" }> => block.type === "ol");
  assert.ok(steps);
  assert.deepEqual(steps.items.map(plain), [
    "Come inside.",
    "Leave the vaporizer on a table at room temperature. Not on the radiator. Not in front of a space heater.",
    "Wait until it feels like room temperature in your hand.",
    "Then plug it in, with its own charger, somewhere you can keep an eye on it.",
  ]);

  const links = ARTICLE_BLOCKS.flatMap((block) => {
    if (block.type === "p") return block.inlines;
    if (block.type === "ul" || block.type === "ol") return block.items.flat();
    if (block.type === "table") return [...block.headers.flat(), ...block.rows.flat(2)];
    return [];
  }).filter((inline) => inline.type === "link");
  assert.deepEqual(links, [
    { type: "link", text: "why is my dry herb vaporizer not producing vapour?", href: "/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor" },
    { type: "link", text: "how to clean a dry herb vaporizer", href: "/resources/how-to-clean-a-dry-herb-vaporizer" },
    { type: "link", text: "how to pack a dry herb vaporizer", href: "/resources/how-to-pack-a-dry-herb-vaporizer" },
  ]);

  const visible = ARTICLE_BLOCKS.flatMap((block) => {
    if (block.type === "h1" || block.type === "h2") return [block.text];
    if (block.type === "p") return [plain(block.inlines)];
    if (block.type === "table") return [...block.headers.map(plain), ...block.rows.map((row) => row.map(plain).join(" | "))];
    return block.items.map(plain);
  }).join("\n");
  assert.match(visible, /Last checked: 2026-12-16/);
  assert.match(visible, /985 O'Connor Dr in East York/);
  assert.match(visible, /Bring government-issued photo ID\./);
  assert.match(visible, /the available capacity will be lower/);
  assert.equal(visible.includes("/flower/"), false);
  assert.equal(visible.includes("/items/"), false);
  assert.equal(visible.includes(forbiddenWeight), false);
  assert.equal(ARTICLE_MARKDOWN.includes(forbiddenWeight), false);
  assert.equal(/farmers link/i.test(visible), false);
  assert.equal(/telnyx/i.test(visible), false);
  assert.equal(/\b\d{3}[-.)]\d{3}[-.)]\d{4}\b/.test(visible), false);
  assert.equal(/https?:\/\//i.test(ARTICLE_MARKDOWN), false);
  assert.equal(/we carry/i.test(visible), false);
  assert.equal(/coupon|promo|\bdeal\b/i.test(visible), false);
});

test("vaporizer cold-weather schema is an Article with the required dates and no offer markup", () => {
  const schema = articleJsonLd();
  assert.equal(schema["@type"], "Article");
  assert.equal(schema.headline, ARTICLE_H1);
  assert.equal(schema.datePublished, "2026-12-22");
  assert.equal(schema.dateModified, "2026-12-22");
  assert.equal(schema.url, ARTICLE_CANONICAL);
  assert.equal(schema.mainEntityOfPage.url, ARTICLE_CANONICAL);
  assert.equal(schema.mainEntityOfPage["@id"], ARTICLE_CANONICAL);
  assert.equal(schema.author.name, "Gas City Cannabis");
  assert.equal(schema.publisher.name, "Gas City Cannabis");
  const raw = JSON.stringify(schema);
  assert.equal(/review|rating|product|offer/i.test(raw), false);
  assert.equal(raw.includes("BreadcrumbList"), false);
  assert.equal(raw.includes(forbiddenWeight), false);
});

test("sitemap and page metadata add only this vaporizer cold-weather article url", () => {
  const sitemapSource = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const needle = "${BASE}/resources/dry-herb-vaporizer-cold-weather";
  assert.equal(sitemapSource.split(needle).length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/how-to-pack-a-dry-herb-vaporizer").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/do-you-need-a-screen-in-a-pipe").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/what-is-a-nectar-collector").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/red-congolese-strain").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/how-to-clean-a-dry-herb-vaporizer").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/cannabis-storage-accessories-glossary").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/cannabis-packaging-recycling-toronto").length - 1, 1);
  assert.match(sitemapSource, /\.\.\.vaporizerNoVaporArticle, \.\.\.vaporizerColdWeatherArticle/);

  const page = readFileSync(new URL("../app/resources/dry-herb-vaporizer-cold-weather/page.tsx", import.meta.url), "utf8");
  assert.match(page, /title: \{ absolute: ARTICLE_H1 \}/);
  assert.match(page, /canonical: ARTICLE_CANONICAL/);
  assert.match(page, /index: true/);
  assert.match(page, /follow: true/);
  assert.match(page, /<h1>\{ARTICLE_H1\}<\/h1>/);
  assert.equal(page.includes("BreadcrumbList"), false);
  assert.equal(page.includes(forbiddenWeight), false);

  const redirects = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.equal(redirects.includes("dry-herb-vaporizer-cold-weather"), false);
  assert.equal(redirects.includes('source: "/resources"'), false);

  const links = readFileSync(new URL("../app/lib/fleet/codedArticles.ts", import.meta.url), "utf8");
  assert.match(links, /dry-herb-vaporizer-cold-weather/);
});
