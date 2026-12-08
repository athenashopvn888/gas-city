export const ARTICLE_PATH = "/resources/how-to-pack-a-dry-herb-vaporizer";
export const ARTICLE_CANONICAL = "https://www.gascitycannabis.com" + ARTICLE_PATH;
export const ARTICLE_DATE = "2026-12-08";

export const ARTICLE_MARKDOWN = `# How to Pack a Dry Herb Vaporizer Without Choking the Airflow

Last checked: 2026-12-02

You've got the device charged, the flower ready, and a chamber the size of a thimble staring back at you. Pack it like a suitcase on holiday and nothing pulls. Sprinkle it in loose and it rattles around. Somewhere between those two is the sweet spot, and most new owners miss it the first few times. GAS CITY CANNABIS walks you through **how to pack a dry herb vaporizer** the practical way: grind, fill, tamp, test, close. Plain steps you can follow at the kitchen table. Adults 19+ only. This is device handling, not a guide to effects.

## How do you pack a dry herb vaporizer?

You pack a dry herb vaporizer by grinding your flower medium-fine, filling the chamber, pressing it lightly so air can still move, then closing it up. That's the short routine. Here it is step by step:

1. **Start clean and cool.** Brush out the last load. Old bits block airflow.
2. **Grind to a medium texture.** Even pieces, no powder, no big chunks.
3. **Fill gradually.** Scoop the ground flower in a little at a time rather than dumping it.
4. **Tap to settle.** A gentle tap on a soft surface helps it find the corners.
5. **Tamp lightly.** One gentle press to level the top. Not a crush.
6. **Wipe the rim.** Stray bits on the edge stop the mouthpiece from sealing.
7. **Do a cold draw.** Before heating, draw through it once. You want light resistance.
8. **Close it up and follow your manual** for heating.

If you were searching how to load a dry herb vaporizer, that's the same job with a different verb. Load, pack, fill: all eight steps.

## How tight should you pack a dry herb vaporizer, and why does it matter?

Pack it firm enough that the flower doesn't rattle, but loose enough that air pulls through with light resistance. It matters because a vaporizer works by moving heat and air through the chamber, and the pack decides whether that air can get through evenly.

What goes wrong at each extreme:

| Packed too tight | Packed too loose |
|---|---|
| The draw feels hard, like a blocked straw | Almost no resistance at all |
| Air can't move through the middle | Flower shifts and settles unevenly |
| Uneven heating through the chamber | Uneven heating, gaps and hot spots |
| Fine bits get pushed into the screen | Bits can fall around the chamber |

The cold draw is your quick fix. Hard to pull? Loosen it with a poker or tool. Air rushes straight through? Add a little more and tamp again.

One more thing: devices heat in different ways, and some want a slightly firmer pack than others. Your manual is the boss here. When it says firm, go firm. When it says loose, go loose.

## What's the right dry herb vaporizer grind?

The right dry herb vaporizer grind is medium: something like coarse salt, even in size, never a powder. Too fine and it clogs the screen and packs into a dense plug. Too coarse and you get gaps and chunks that don't heat evenly.

Three grind rules for the kitchen table:

- **Even beats fine.** A consistent grind packs more evenly than a mix of dust and chunks.
- **Check your screen.** If bits are getting through, your grind is too fine for your device.

## How much weed goes in a dry herb vaporizer?

As much as fills the chamber the way your manual describes, and no more. Every chamber is a different size, so there's no single number. What matters is the fill level the device is designed around.

A few practical notes:

- **Full to the rim** with a light tamp is what some manuals call for. Check yours.
- **A partial load** can leave flower loose in the chamber, so check what your manual says about it.
- **Overfilling** stops the lid or mouthpiece from sealing. If it won't close easily, take some out.

So if you're wondering how much weed in a dry herb vaporizer is right, the answer lives in the manual, not on a scale. We're keeping this to the chamber. The fill level is a device setting, not a target.

## Temperature, in one line

Use the settings your device's manual recommends. That's it. The manual knows your device better than any forum.

## What's left in the chamber afterwards?

When you're done, let the device cool, empty the chamber, then give it a quick brush so the next load starts clean.

For the deeper clean, our guide on [how to clean a dry herb vaporizer](/resources/how-to-clean-a-dry-herb-vaporizer) has the full routine, step by step.

## How to pack a dry herb vaporizer: mistakes to skip

- **Packing a warm chamber.** Let it cool first. It's easier and safer.
- **Grinding to dust.** It clogs everything.
- **Skipping the cold draw.** Two seconds that save a whole load.
- **Ignoring the rim.** One crumb on the edge and the seal leaks.
- **Packing harder to "fix" a weak draw.** Usually the opposite helps.

Keep the device, the grinder and the flower stored up high and closed, away from children and pets.

## Pack it right, then come say hi

Now you know how to pack a dry herb vaporizer: medium grind, gentle fill, light tamp, cold draw, close. Got a device question we didn't cover? Bring it to GAS CITY CANNABIS at 985 O'Connor Dr in East York and we'll talk it through. Check our [visit page](/visit) before you head over. Adults 19+ only.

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

export const ARTICLE_DESCRIPTION = "You've got the device charged, the flower ready, and a chamber the size of a thimble staring back at you.";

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
