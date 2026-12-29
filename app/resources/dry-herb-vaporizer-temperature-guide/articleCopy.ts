export const ARTICLE_PATH = "/resources/dry-herb-vaporizer-temperature-guide";
export const ARTICLE_CANONICAL = "https://www.gascitycannabis.com" + ARTICLE_PATH;
export const ARTICLE_DATE = "2026-12-29";

export const ARTICLE_MARKDOWN = `# Dry Herb Vaporizer Temperature Guide: The Three Bands, Read by Aroma, Vapour and Colour

Last checked: 2026-12-22

The **dry herb vaporizer temperature** range for most devices sits somewhere between roughly 175°C and 210°C (about 350°F to 410°F), and where you land inside that range changes what you notice: lighter aroma and thinner vapour down low, a middle ground in between, and thicker vapour up top, closer to roasting, without crossing into burning.

So you finally got the hang of loading the chamber, and now there's a number glowing on the screen asking you to make a decision. 180? 195? Crank it to the top and call it a day? Slow down, friend. Picking that number is less mysterious than it looks. This dry herb vaporizer temperature guide from GAS CITY CANNABIS breaks the range into three plain bands, judged by what you can actually see and smell. For adults 19+.

## What dry herb vaporizer temperature should you set?

Set your dry herb vaporizer somewhere inside roughly 175°C to 210°C, and pick the spot based on what you want to observe: lighter aroma and wispy vapour at the low end, or thicker, more visible vapour toward the top. There's no single magic number, and your manual always gets the final say on your particular device.

If you typed "what temp to vape dry herb" into a search bar, that's the honest answer. The range is the map. The three bands below are how you read it.

## The three bands at a glance

| Band | Approx. setting | Aroma and flavour | Vapour visibility | Spent herb colour |
|---|---|---|---|---|
| Low | ~175–185°C (~350–365°F) | Light, delicate aroma | Thin, sometimes barely visible | Light tan to light brown |
| Medium | ~185–200°C (~365–390°F) | Fuller, rounder aroma | Clearly visible | Medium brown |
| High | ~200–210°C (~390–410°F) | Heavier, toastier aroma | Thickest vapour of the three | Dark brown |

A word on reading that table: treat every number as approximate. Devices measure and display heat differently, and some don't show a number at all. The observations are the useful part.

### Low band: ~175–185°C

At the bottom of the range, the aroma tends to be light and delicate. The vapour is thin, and on some devices it can be hard to see at all. Don't panic if the cloud looks like almost nothing. Thin vapour at a low setting isn't automatically a sign that something's broken. The herb left in the chamber usually comes out a light tan or light brown, and it can still carry plenty of aroma.

### Medium band: ~185–200°C

The middle of the range is where a lot of people park their device. The aroma comes through fuller and rounder than at the low band, and the vapour is clearly visible on a normal draw. Afterwards, the spent herb is usually a medium brown. If you're after a balance between the two ends, this is the band to start exploring.

### High band: ~200–210°C

Near the top, the vapour gets thicker and the aroma turns heavier and toastier, closer to roasting. The spent herb comes out dark brown. This is also where you need to pay attention, because push past the top of the range and you start heading toward charring, which we'll get to below.

## What is temperature stepping, and how do you tell when a bowl is finished?

Temperature stepping means starting a session at a lower setting and bumping the heat up partway through, and you can tell a bowl is finished when the vapour thins out, the aroma fades, and the spent herb has turned an even brown. It's the simplest way to use the whole range on one load.

Here's a kitchen-table version:

1. **Start low.** Begin in the low band, around 175–185°C, and take a few slow draws. Notice the aroma.
2. **Step up.** When the vapour gets wispy and the aroma starts to fade, bump the setting into the medium band.
3. **Step again if you like.** If there's still life in the load, move toward the high band for the last stretch.
4. **Check the chamber.** Let it cool, open it, and look. Even brown, faded aroma, thin vapour? Done.

Some devices let you change the setting mid-session with a button. Others run a fixed cycle. Check what yours does.

How do you tell a bowl is finished without guessing? Use all three signals together:

- **Vapour:** it gets thinner, even at the higher setting.
- **Aroma:** it fades or turns plainly toasty.
- **Colour:** the herb is an even brown, not patchy.

One patchy load isn't a temperature problem by itself, though. If the chamber looks half-done on one side, check how it was packed in [how to pack a dry herb vaporizer](/resources/how-to-pack-a-dry-herb-vaporizer).

## Why does weed taste burnt in a vaporizer, and how do you avoid charring it?

Weed tastes burnt in a vaporizer when the heat goes high enough to start charring the flower instead of gently heating it, and you avoid it by staying inside your device's recommended range and watching for the warning signs. Charred herb turns very dark or black in spots, and the aroma shifts to a sharp, burnt smell.

Signs you've gone too high:

- **Very dark or black flecks** in the spent herb.
- **A burnt smell** instead of the flower's own aroma.
- **A scorched taste** on the draw.

How to avoid it:

- **Read the manual.** It lists the range your device is built for.
- **Move up in small steps.** Big jumps make it harder to notice when you've crossed the line.
- **Stop when the signals say done.** Running a finished load hotter just pushes it toward charring.
- **Keep the chamber clean.** Old residue can add a burnt taste of its own. Our routine is in [how to clean a dry herb vaporizer](/resources/how-to-clean-a-dry-herb-vaporizer).

And if you're getting little or no vapour at a setting that used to work, that's a different job. Run through [why is my dry herb vaporizer not producing vapor](/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor) before you start changing temperatures.

## So what's the best temperature for dry herb vaporizer sessions?

The best temperature for dry herb vaporizer sessions is the one that gives you the aroma, vapour and spent-herb colour you're after, inside the range your manual recommends. For some people that's the light, delicate low band. For others it's the middle. Others like to step through all three.

A quick way to find your own:

1. Pick one band and stick with it for a session.
2. Note the aroma, how visible the vapour is, and the colour of the spent herb.
3. Try the next band on a fresh load and compare your notes.
4. Keep a simple note on your phone if you like. Three sessions and you'll know your preference.

That's the whole trick. Observe, compare, adjust.

## Dial in your settings on O'Connor Drive

That's this vaporizer temperature guide in a nutshell: know the range, read the three bands by aroma, vapour and colour, step up as the session goes, and stay clear of charring. Still working out your dry herb vaporizer temperature? Bring your questions to GAS CITY CANNABIS at 985 O'Connor Dr in East York. Adults 19+ only.

Bring government-issued photo ID.

Last checked: 2026-12-22
`;

export type Inline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "em"; text: string }
  | { type: "link"; text: string; href: string };

export type Block =
  | { type: "h1"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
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
    if (line.startsWith("### ")) {
      flushList();
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      continue;
    }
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

export const ARTICLE_DESCRIPTION = "This dry herb vaporizer temperature guide from GAS CITY CANNABIS breaks the range into three plain bands, judged by what you can actually see and smell.";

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
      name: "Gas City Cannabis",
      url: "https://www.gascitycannabis.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Gas City Cannabis",
      url: "https://www.gascitycannabis.com",
    },
  };
}
