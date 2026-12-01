export const ARTICLE_PATH = "/resources/do-you-need-a-screen-in-a-pipe";
export const ARTICLE_CANONICAL = "https://www.gascitycannabis.com" + ARTICLE_PATH;
export const ARTICLE_DATE = "2026-12-01";

export const ARTICLE_MARKDOWN = `# Do You Need a Screen in a Pipe? A Kitchen-Table Answer From O'Connor Drive

Last checked: 2026-11-25

You pack a fresh bowl, draw once, and a little crumb of flower shoots straight down the stem. Now it's stuck somewhere you can't see, and your pipe whistles like a kettle. Every pipe owner gets there eventually, and the next question is always the same: **do you need a screen in a pipe**, or is that just one more thing to lose in the junk drawer? GAS CITY CANNABIS answers it the East York way: practical, household-level and list-friendly. For adults 19+.

## Do you need a screen in a pipe?

Not every time: a screen earns its place when the hole at the bottom of the bowl is wide or the flower is ground fine enough to get pulled through. One accessory shop's screen guide says flatly that not every pipe needs one. A second accessory guide lists the same triggers: a large hole, a fine grind or material that keeps falling through.

Use this as your home checklist.

**You probably want a screen when:**

- Bits of flower keep ending up in the stem or mouthpiece.
- The hole in the bowl looks wide.
- You grind fine.
- The pipe clogs fast and the draw keeps tightening.

**You can probably skip it when:**

- The bowl has a built-in screen or a narrow passage.
- The hole is small to begin with.
- You break flower up coarse.
- You start the bowl with one slightly larger piece at the bottom (screen guides describe this as a natural plug).

So the honest answer: check the bowl, check your grind, then decide.

## What are pipe screens?

Pipe screens are small mesh or perforated discs that sit at the bottom of the bowl, keeping loose material in place while still letting air through. One guide describes them as a barrier between the bowl and the stem. That's all they are: a tiny gate.

**Pipe screens** show up in a few forms:

- **Brass mesh:** thin circles, flexible, easy to press into shape.
- **Stainless steel mesh:** stiffer and more durable than brass.
- **Glass "daisy" screens:** small petal-shaped glass inserts; the gaps between the petals let air pass.
- **Built-in screens:** holes or a shaped bottom made right into the bowl.

## What are pipe screens made of?

Pipe screens are made of metal mesh (brass or stainless steel) or glass, with some pieces using a built-in glass screen instead. Both accessory guides list those materials. Titanium versions exist, but they're the niche option.

## Glass vs metal pipe screen: the practical comparison

We're comparing handling here, nothing else. No claims either way about what you're breathing.

| | Metal mesh (brass / steel) | Glass daisy |
|---|---|---|
| Shaping | Press it into a cup to fit | Rigid, can't be shaped |
| Sizing | Go a little bigger than the hole and shape it down | Has to be the right size from the start |
| Lifespan | Brass clogs fairly quickly; steel lasts longer | Reusable with cleaning |
| Weak spots | Bends, warps | Can chip or break; can shift in the bowl |
| Upkeep | Usually replaced | Soak, rinse, reuse |

The **glass vs metal pipe screen** choice comes down to your pipe's bowl and how fussy you are about swapping. A glass daisy that's the wrong size is just a marble.

## How to fit one

1. **Size it.** Mesh should be slightly larger than the hole, per the accessory guides.
2. **Shape it.** Press mesh into a shallow cup with your thumb or the back of a pen.
3. **Seat it flat.** It should cover the hole without being jammed deep. Guides warn against pushing it too far down.
4. **Test the draw empty.** If air won't move, the screen's too tight or doubled up. Use one at a time.

## How do you clean or replace a pipe screen?

You replace a metal pipe screen once it's clogged, bent or won't sit flat, and you clean a glass screen by soaking it in isopropyl alcohol, rinsing it and letting it air-dry. Accessory guides note metal screens are mostly meant to be replaced, while glass ones are easier to clean and reuse.

Home routine:

- Pick the screen out with tweezers when you clean the pipe.
- Toss tired metal mesh; it's built to be swapped.
- Glass daisies go in a small jar of isopropyl, then a warm rinse and a full air-dry.
- Health Canada groups rubbing alcohol with other flammable liquids and advises keeping pourable fuels tightly capped and away from flames, so cap it and keep it clear of any flame.

Spares are tiny and wander off. Keep them in a small labelled container with the rest of your kit; our [storage accessories glossary](/resources/cannabis-storage-accessories-glossary) covers the tidy-home side of that.

## Quick recap

- **Do you need a screen in a pipe?** Only when the hole's wide, the grind is fine or bits get through.
- **What are pipe screens?** Small mesh or glass gates at the bottom of the bowl.
- **Glass vs metal pipe screen:** shapeable and swappable vs rigid and reusable.

## Ask us on O'Connor Drive

Still wondering do you need a screen in a pipe for your own setup? Bring the question to GAS CITY CANNABIS at 985 O'Connor Dr in East York, and we'll talk it through in plain terms. Check the [visit page](/visit) before you head over.

Bring government-issued photo ID.
`;

export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "em"; text: string }
  | { type: "link"; text: string; href: string };

export type Block =
  | { type: "h1"; text: string }
  | { type: "h2"; text: string }
  | { type: "p"; inlines: Inline[] }
  | { type: "ul"; items: Inline[][] }
  | { type: "ol"; items: Inline[][] }
  | { type: "table"; headers: Inline[][]; rows: Inline[][][] };

export function parseInlines(input: string): Inline[] {
  return input
    .split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g)
    .filter((part) => part.length > 0)
    .map((part) => {
      const strong = part.match(/^\*\*([^*]+)\*\*$/);
      if (strong) return { type: "strong", text: strong[1] };
      const emphasis = part.match(/^\*([^*]+)\*$/);
      if (emphasis) return { type: "em", text: emphasis[1] };
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) return { type: "link", text: link[1], href: link[2] };
      return { type: "text", text: part };
    });
}

function isTableLine(line: string): boolean {
  return line.startsWith("|") && line.endsWith("|");
}

function splitRow(line: string): string[] {
  return line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isSeparatorRow(line: string): boolean {
  const cells = splitRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

export function parseArticle(markdown: string): Block[] {
  const withoutComments = markdown.replace(/<!--[\s\S]*?-->/g, "");
  const blocks: Block[] = [];
  let list: { type: "ul" | "ol"; items: Inline[][] } | null = null;
  let tableLines: string[] | null = null;

  const flushList = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };

  const flushTable = () => {
    if (!tableLines) return;
    const rows = tableLines.filter((line) => !isSeparatorRow(line)).map(splitRow);
    tableLines = null;
    if (rows.length === 0) return;
    const [headers, ...body] = rows;
    blocks.push({
      type: "table",
      headers: headers.map(parseInlines),
      rows: body.map((row) => row.map(parseInlines)),
    });
  };

  const flush = () => {
    flushList();
    flushTable();
  };

  for (const raw of withoutComments.split("\n")) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    if (isTableLine(line)) {
      flushList();
      if (!tableLines) tableLines = [];
      tableLines.push(line);
      continue;
    }
    flushTable();
    if (line.startsWith("## ")) {
      flushList();
      blocks.push({ type: "h2", text: line.slice(3).trim() });
      continue;
    }
    if (line.startsWith("# ")) {
      flushList();
      blocks.push({ type: "h1", text: line.slice(2).trim() });
      continue;
    }
    const unordered = line.match(/^- (.*)$/);
    if (unordered) {
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(parseInlines(unordered[1]));
      continue;
    }
    const ordered = line.match(/^\d+\. (.*)$/);
    if (ordered) {
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(parseInlines(ordered[1]));
      continue;
    }
    flushList();
    const italic = line.match(/^\*([^*]+)\*$/);
    if (italic) {
      blocks.push({ type: "p", inlines: [{ type: "em", text: italic[1] }] });
      continue;
    }
    blocks.push({ type: "p", inlines: parseInlines(line) });
  }
  flush();
  return blocks;
}

export function inlineText(inlines: Inline[]): string {
  return inlines.map((part) => part.text).join("");
}

export const ARTICLE_BLOCKS = parseArticle(ARTICLE_MARKDOWN.trim());

const heading = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "h1" }> => block.type === "h1");
export const ARTICLE_H1 = heading?.text ?? "";

export const ARTICLE_DESCRIPTION = "You pack a fresh bowl, draw once, and a little crumb of flower shoots straight down the stem.";

const lastCheckedBlock = ARTICLE_BLOCKS.find((block): block is Extract<Block, { type: "p" }> => {
  return block.type === "p" && inlineText(block.inlines).startsWith("Last checked:");
});
export const ARTICLE_LAST_CHECKED = lastCheckedBlock ? inlineText(lastCheckedBlock.inlines) : "";

export function articleJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_H1,
    description: ARTICLE_DESCRIPTION,
    datePublished: ARTICLE_DATE,
    dateModified: ARTICLE_DATE,
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_CANONICAL, url: ARTICLE_CANONICAL },
    url: ARTICLE_CANONICAL,
    author: {
      "@type": "Organization",
      name: "GAS CITY CANNABIS",
      url: "https://www.gascitycannabis.com",
    },
    publisher: {
      "@type": "Organization",
      name: "GAS CITY CANNABIS",
      url: "https://www.gascitycannabis.com",
    },
  };
}
