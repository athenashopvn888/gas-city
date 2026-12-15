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
} from "../app/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor/articleCopy.ts";

const forbiddenWeight = ["3", ".5"].join("");

function plain(inlines: Inline[]): string {
  return inlineText(inlines);
}

test("vaporizer no-vapor article keeps the exact heading, canonical, dateline, and one-sentence description", () => {
  assert.equal(ARTICLE_PATH, "/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor");
  assert.equal(ARTICLE_CANONICAL, "https://www.gascitycannabis.com/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor");
  assert.equal(ARTICLE_H1, "Dry Herb Vaporizer Not Producing Vapor? Run This East York Checklist First");
  assert.equal(ARTICLE_LAST_CHECKED, "Last checked: 2026-12-09");
  assert.equal(ARTICLE_DATE, "2026-12-15");
  assert.ok(ARTICLE_DESCRIPTION.length <= 155);
  assert.equal((ARTICLE_DESCRIPTION.match(/\./g) || []).length, 1);
  assert.equal(ARTICLE_DESCRIPTION.endsWith("."), true);
  assert.equal(
    ARTICLE_DESCRIPTION,
    "Before you blame the device, the weather or the universe, take a breath: a dry herb vaporizer not producing vapor is usually a small, fixable thing.",
  );
  const intro = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "p" }> => {
    return block.type === "p" && !plain(block.inlines).startsWith("Last checked:");
  });
  assert.ok(intro);
  assert.equal(plain(intro.inlines).includes(ARTICLE_DESCRIPTION), true);
});

test("vaporizer no-vapor article renders the approved body and only the three internal links", () => {
  const headings = ARTICLE_BLOCKS.filter((block) => block.type === "h1" || block.type === "h2").map((block) => block.text);
  assert.deepEqual(headings, [
    "Dry Herb Vaporizer Not Producing Vapor? Run This East York Checklist First",
    "Why is my dry herb vaporizer not producing vapour?",
    "The checklist: symptom, likely cause, what to try",
    "How do you tell if it's the battery or the way it's packed, and what do you try first?",
    "Is the screen or mouthpiece clogged?",
    "Can flower be too moist for a vaporizer?",
    "Weak vapour, dry herb vaporizer edition: the quick self-check",
    "When should you stop and check the manual or contact the maker?",
    "Dry herb vaporizer not producing vapor: quick answers",
    "Bring your device questions to O'Connor Drive",
  ]);

  const steps = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "ol" }> => block.type === "ol");
  assert.ok(steps);
  assert.deepEqual(steps.items.map(plain), [
    "Charge it fully. Use the cable and adapter that came with it, and look inside the port for lint.",
    "Wait for the ready signal. A pull taken before the heater settles is a classic weak first draw.",
    "Check the pack. Too tight chokes the airflow. Too loose lets air rush past the flower. You want firm and even, with room to breathe.",
    "Check the grind. Big chunks heat unevenly. An even, medium grind gives the heat more surface to work with.",
    "Slow your draw. A slow, steady pull gives the device time to do its job. Short, sharp pulls tend to underperform.",
  ]);

  const table = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "table" }> => block.type === "table");
  assert.ok(table);
  assert.deepEqual(table.headers.map(plain), ["What you notice", "Likely cause", "What to try"]);
  assert.equal(table.rows.length, 7);
  assert.deepEqual(table.rows[0].map(plain), [
    "Slow to heat, or shuts off mid-session",
    "Low, worn or poorly charging battery",
    "Charge fully; try the cable and adapter the maker supplies; check the port for lint",
  ]);
  assert.deepEqual(table.rows[6].map(plain), [
    "Settings look off",
    "Setting not matched to the manual",
    "Follow your device's settings and manual",
  ]);

  const links = ARTICLE_BLOCKS.flatMap((block) => {
    if (block.type === "p") return block.inlines;
    if (block.type === "ul" || block.type === "ol") return block.items.flat();
    if (block.type === "table") return [...block.headers.flat(), ...block.rows.flat(2)];
    return [];
  }).filter((inline) => inline.type === "link");
  assert.deepEqual(links, [
    { type: "link", text: "how to clean a dry herb vaporizer", href: "/resources/how-to-clean-a-dry-herb-vaporizer" },
    { type: "link", text: "do you need a screen in a pipe", href: "/resources/do-you-need-a-screen-in-a-pipe" },
    { type: "link", text: "how to find the store", href: "/visit" },
  ]);

  const visible = ARTICLE_BLOCKS.flatMap((block) => {
    if (block.type === "h1" || block.type === "h2") return [block.text];
    if (block.type === "p") return [plain(block.inlines)];
    if (block.type === "table") return [...block.headers.map(plain), ...block.rows.map((row) => row.map(plain).join(" | "))];
    return block.items.map(plain);
  }).join("\n");
  assert.match(visible, /Last checked: 2026-12-09/);
  assert.match(visible, /985 O'Connor Dr, East York/);
  assert.match(visible, /Bring government-issued photo ID\./);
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

test("vaporizer no-vapor schema is an Article with the required dates and no offer markup", () => {
  const schema = articleJsonLd();
  assert.equal(schema["@type"], "Article");
  assert.equal(schema.headline, ARTICLE_H1);
  assert.equal(schema.datePublished, "2026-12-15");
  assert.equal(schema.dateModified, "2026-12-15");
  assert.equal(schema.url, ARTICLE_CANONICAL);
  assert.equal(schema.mainEntityOfPage.url, ARTICLE_CANONICAL);
  assert.equal(schema.mainEntityOfPage["@id"], ARTICLE_CANONICAL);
  assert.equal(schema.author.name, "GAS CITY CANNABIS");
  assert.equal(schema.publisher.name, "GAS CITY CANNABIS");
  const raw = JSON.stringify(schema);
  assert.equal(/review|rating|product|offer/i.test(raw), false);
  assert.equal(raw.includes("BreadcrumbList"), false);
  assert.equal(raw.includes(forbiddenWeight), false);
});

test("sitemap and page metadata add only this vaporizer no-vapor article url", () => {
  const sitemapSource = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const needle = "${BASE}/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor";
  assert.equal(sitemapSource.split(needle).length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/how-to-pack-a-dry-herb-vaporizer").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/do-you-need-a-screen-in-a-pipe").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/what-is-a-nectar-collector").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/red-congolese-strain").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/how-to-clean-a-dry-herb-vaporizer").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/cannabis-storage-accessories-glossary").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/cannabis-packaging-recycling-toronto").length - 1, 1);
  assert.match(sitemapSource, /\.\.\.vaporizerPackArticle, \.\.\.vaporizerNoVaporArticle/);

  const page = readFileSync(new URL("../app/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor/page.tsx", import.meta.url), "utf8");
  assert.match(page, /title: \{ absolute: ARTICLE_H1 \}/);
  assert.match(page, /canonical: ARTICLE_CANONICAL/);
  assert.match(page, /index: true/);
  assert.match(page, /follow: true/);
  assert.match(page, /<h1>\{ARTICLE_H1\}<\/h1>/);
  assert.equal(page.includes("BreadcrumbList"), false);
  assert.equal(page.includes(forbiddenWeight), false);

  const redirects = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.equal(redirects.includes("why-is-my-dry-herb-vaporizer-not-producing-vapor"), false);
  assert.equal(redirects.includes('source: "/resources"'), false);

  const links = readFileSync(new URL("../app/lib/fleet/codedArticles.ts", import.meta.url), "utf8");
  assert.match(links, /why-is-my-dry-herb-vaporizer-not-producing-vapor/);
});
