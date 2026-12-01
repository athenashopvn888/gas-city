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
} from "../app/resources/do-you-need-a-screen-in-a-pipe/articleCopy.ts";

const forbiddenWeight = ["3", ".5"].join("");

function plain(inlines: Inline[]): string {
  return inlineText(inlines);
}

test("pipe screen article keeps the exact heading, canonical, dateline, and one-sentence description", () => {
  assert.equal(ARTICLE_PATH, "/resources/do-you-need-a-screen-in-a-pipe");
  assert.equal(ARTICLE_CANONICAL, "https://www.gascitycannabis.com/resources/do-you-need-a-screen-in-a-pipe");
  assert.equal(ARTICLE_H1, "Do You Need a Screen in a Pipe? A Kitchen-Table Answer From O'Connor Drive");
  assert.equal(ARTICLE_LAST_CHECKED, "Last checked: 2026-11-25");
  assert.equal(ARTICLE_DATE, "2026-12-01");
  assert.ok(ARTICLE_DESCRIPTION.length <= 155);
  assert.equal((ARTICLE_DESCRIPTION.match(/\./g) || []).length, 1);
  assert.equal(ARTICLE_DESCRIPTION.endsWith("."), true);
  assert.equal(
    ARTICLE_DESCRIPTION,
    "You pack a fresh bowl, draw once, and a little crumb of flower shoots straight down the stem.",
  );
  const intro = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "p" }> => {
    return block.type === "p" && !plain(block.inlines).startsWith("Last checked:");
  });
  assert.ok(intro);
  assert.equal(plain(intro.inlines).includes(ARTICLE_DESCRIPTION), true);
});

test("pipe screen article renders the approved body and only the two internal links", () => {
  const headings = ARTICLE_BLOCKS.filter((block) => block.type === "h1" || block.type === "h2").map((block) => block.text);
  assert.deepEqual(headings, [
    "Do You Need a Screen in a Pipe? A Kitchen-Table Answer From O'Connor Drive",
    "Do you need a screen in a pipe?",
    "What are pipe screens?",
    "What are pipe screens made of?",
    "Glass vs metal pipe screen: the practical comparison",
    "How to fit one",
    "How do you clean or replace a pipe screen?",
    "Quick recap",
    "Ask us on O'Connor Drive",
  ]);

  const table = ARTICLE_BLOCKS.find((block) => block.type === "table");
  assert.ok(table && table.type === "table");
  assert.deepEqual(table.headers.map(plain), ["", "Metal mesh (brass / steel)", "Glass daisy"]);
  assert.deepEqual(table.rows.map((row) => row.map(plain)), [
    ["Shaping", "Press it into a cup to fit", "Rigid, can't be shaped"],
    ["Sizing", "Go a little bigger than the hole and shape it down", "Has to be the right size from the start"],
    ["Lifespan", "Brass clogs fairly quickly; steel lasts longer", "Reusable with cleaning"],
    ["Weak spots", "Bends, warps", "Can chip or break; can shift in the bowl"],
    ["Upkeep", "Usually replaced", "Soak, rinse, reuse"],
  ]);

  const lists = ARTICLE_BLOCKS.filter((block) => block.type === "ol" || block.type === "ul");
  assert.deepEqual(lists.map((block) => block.items.map(plain)), [
    [
      "Bits of flower keep ending up in the stem or mouthpiece.",
      "The hole in the bowl looks wide.",
      "You grind fine.",
      "The pipe clogs fast and the draw keeps tightening.",
    ],
    [
      "The bowl has a built-in screen or a narrow passage.",
      "The hole is small to begin with.",
      "You break flower up coarse.",
      "You start the bowl with one slightly larger piece at the bottom (screen guides describe this as a natural plug).",
    ],
    [
      "Brass mesh: thin circles, flexible, easy to press into shape.",
      "Stainless steel mesh: stiffer and more durable than brass.",
      "Glass \"daisy\" screens: small petal-shaped glass inserts; the gaps between the petals let air pass.",
      "Built-in screens: holes or a shaped bottom made right into the bowl.",
    ],
    [
      "Size it. Mesh should be slightly larger than the hole, per the accessory guides.",
      "Shape it. Press mesh into a shallow cup with your thumb or the back of a pen.",
      "Seat it flat. It should cover the hole without being jammed deep. Guides warn against pushing it too far down.",
      "Test the draw empty. If air won't move, the screen's too tight or doubled up. Use one at a time.",
    ],
    [
      "Pick the screen out with tweezers when you clean the pipe.",
      "Toss tired metal mesh; it's built to be swapped.",
      "Glass daisies go in a small jar of isopropyl, then a warm rinse and a full air-dry.",
      "Health Canada groups rubbing alcohol with other flammable liquids and advises keeping pourable fuels tightly capped and away from flames, so cap it and keep it clear of any flame.",
    ],
    [
      "Do you need a screen in a pipe? Only when the hole's wide, the grind is fine or bits get through.",
      "What are pipe screens? Small mesh or glass gates at the bottom of the bowl.",
      "Glass vs metal pipe screen: shapeable and swappable vs rigid and reusable.",
    ],
  ]);

  const links = ARTICLE_BLOCKS.flatMap((block) => {
    if (block.type === "p") return block.inlines;
    if (block.type === "ul" || block.type === "ol") return block.items.flat();
    if (block.type === "table") return [...block.headers.flat(), ...block.rows.flat(2)];
    return [];
  }).filter((inline) => inline.type === "link");
  assert.deepEqual(links, [
    { type: "link", text: "storage accessories glossary", href: "/resources/cannabis-storage-accessories-glossary" },
    { type: "link", text: "visit page", href: "/visit" },
  ]);

  const visible = ARTICLE_BLOCKS.flatMap((block) => {
    if (block.type === "h1" || block.type === "h2") return [block.text];
    if (block.type === "p") return [plain(block.inlines)];
    if (block.type === "table") return [...block.headers.map(plain), ...block.rows.map((row) => row.map(plain).join(" | "))];
    return block.items.map(plain);
  }).join("\n");
  assert.match(visible, /Last checked: 2026-11-25/);
  assert.match(visible, /985 O'Connor Dr in East York/);
  assert.equal(visible.includes("/flower/"), false);
  assert.equal(visible.includes("/items/"), false);
  assert.equal(visible.includes(forbiddenWeight), false);
  assert.equal(ARTICLE_MARKDOWN.includes(forbiddenWeight), false);
  assert.equal(/farmers link/i.test(visible), false);
  assert.equal(/telnyx/i.test(visible), false);
  assert.equal(/\b\d{3}[-.)]\d{3}[-.)]\d{4}\b/.test(visible), false);
  assert.equal(/https?:\/\//i.test(ARTICLE_MARKDOWN), false);
  assert.equal(/we carry/i.test(visible), false);
});

test("pipe screen schema is an Article with the required dates and no offer markup", () => {
  const schema = articleJsonLd();
  assert.equal(schema["@type"], "Article");
  assert.equal(schema.headline, ARTICLE_H1);
  assert.equal(schema.datePublished, "2026-12-01");
  assert.equal(schema.dateModified, "2026-12-01");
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

test("sitemap and page metadata add only this pipe screen article url", () => {
  const sitemapSource = readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const needle = "${BASE}/resources/do-you-need-a-screen-in-a-pipe";
  assert.equal(sitemapSource.split(needle).length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/what-is-a-nectar-collector").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/red-congolese-strain").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/how-to-clean-a-dry-herb-vaporizer").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/cannabis-storage-accessories-glossary").length - 1, 1);
  assert.equal(sitemapSource.split("${BASE}/resources/cannabis-packaging-recycling-toronto").length - 1, 1);
  assert.match(sitemapSource, /\.\.\.nectarCollectorArticle, \.\.\.pipeScreenArticle/);

  const page = readFileSync(new URL("../app/resources/do-you-need-a-screen-in-a-pipe/page.tsx", import.meta.url), "utf8");
  assert.match(page, /title: \{ absolute: ARTICLE_H1 \}/);
  assert.match(page, /canonical: ARTICLE_CANONICAL/);
  assert.match(page, /index: true/);
  assert.match(page, /follow: true/);
  assert.match(page, /<h1>\{ARTICLE_H1\}<\/h1>/);
  assert.equal(page.includes("BreadcrumbList"), false);
  assert.equal(page.includes(forbiddenWeight), false);

  const redirects = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.equal(redirects.includes("do-you-need-a-screen-in-a-pipe"), false);
  assert.equal(redirects.includes('source: "/resources"'), false);

  const links = readFileSync(new URL("../app/lib/fleet/codedArticles.ts", import.meta.url), "utf8");
  assert.match(links, /do-you-need-a-screen-in-a-pipe/);
});
