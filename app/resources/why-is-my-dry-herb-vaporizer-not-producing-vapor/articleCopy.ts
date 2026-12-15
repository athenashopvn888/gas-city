export const ARTICLE_PATH = "/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor";
export const ARTICLE_CANONICAL = "https://www.gascitycannabis.com" + ARTICLE_PATH;
export const ARTICLE_DATE = "2026-12-15";

export const ARTICLE_MARKDOWN = `# Dry Herb Vaporizer Not Producing Vapor? Run This East York Checklist First

Last checked: 2026-12-09

You charged it. You loaded it. You waited. You pull, and nothing. Before you blame the device, the weather or the universe, take a breath: a dry herb vaporizer not producing vapor is usually a small, fixable thing. GAS CITY CANNABIS has the kitchen-table version. Most "no vapour" problems come down to a short list you can check at home: the battery or charge, heat-up time, how it's packed, a clogged screen or mouthpiece, or flower that's too moist. Go through them in order. For adults 19+.

## Why is my dry herb vaporizer not producing vapour?

Most of the time, it's one of five things you can check yourself: power, heat-up time, packing, a clog, or moisture in the flower. Start with the easiest and work down.

One reality check first. Vapour isn't smoke. A troubleshooting guide we read puts it plainly: vapour is thinner and less dense, and at lower settings it can look close to invisible even when the device is working the way it should. So before you tear the thing apart, ask whether you're getting nothing at all, or just less than you expected to see.

If it's truly nothing, here's the checklist.

## The checklist: symptom, likely cause, what to try

| What you notice | Likely cause | What to try |
|---|---|---|
| Slow to heat, or shuts off mid-session | Low, worn or poorly charging battery | Charge fully; try the cable and adapter the maker supplies; check the port for lint |
| Weak first pull, fine after | Drawing before it finished heating | Wait for the device's "ready" signal |
| Hard to pull | Packed too tight, or a clogged screen | Empty it, repack firm but not crushed, check the screen |
| Air rushes through, thin vapour | Packed too loose, or a coarse grind | Even, medium grind; fill with a gentle, level press |
| Got weaker over weeks | Residue in the screen, vapour path or mouthpiece | Give it a proper clean |
| Weak vapour from damp flower | Too much moisture in the flower | Let storage do its job (see below) |
| Settings look off | Setting not matched to the manual | Follow your device's settings and manual |

That table answers most versions of "dry herb vape not hitting." The rest of this page is the detail.

## How do you tell if it's the battery or the way it's packed, and what do you try first?

If the device heats slowly, can't hold its heat or switches off, think battery; if it heats normally but the draw feels tight or airy, think packing. That split saves you a lot of guessing.

Try this order:

1. **Charge it fully.** Use the cable and adapter that came with it, and look inside the port for lint.
2. **Wait for the ready signal.** A pull taken before the heater settles is a classic weak first draw.
3. **Check the pack.** Too tight chokes the airflow. Too loose lets air rush past the flower. You want firm and even, with room to breathe.
4. **Check the grind.** Big chunks heat unevenly. An even, medium grind gives the heat more surface to work with.
5. **Slow your draw.** A slow, steady pull gives the device time to do its job. Short, sharp pulls tend to underperform.

If the battery side keeps failing after a full charge, skip ahead to the safety section below.

## Is the screen or mouthpiece clogged?

If your vaporizer worked fine and slowly got weaker, a clog is the prime suspect. Residue and fine bits build up in the screen, the vapour path and the mouthpiece, and the draw gets tighter until there's almost nothing left.

The fix is a proper clean, and we wrote the whole routine down: [how to clean a dry herb vaporizer](/resources/how-to-clean-a-dry-herb-vaporizer). Power off and cool down first. If you're fuzzy on what a screen actually does, our pipe-screen explainer, [do you need a screen in a pipe](/resources/do-you-need-a-screen-in-a-pipe), covers the basics, and the same idea applies here.

## Can flower be too moist for a vaporizer?

Yes, flower that's holding too much moisture tends to give weak vapour, and properly cured, slightly springy flower generally works better than damp flower. If your buds feel wet or spongy, the issue might be in the jar, not the device.

The fix isn't a hack. It's storage: a sealed container in a cool, dark, steady spot, closed every time.

## Weak vapour, dry herb vaporizer edition: the quick self-check

Before you call it broken, run these five questions:

- **Is it charged?** Fully, with the right cable?
- **Did I wait?** For the ready signal, every time?
- **Is the pack even?** Not crushed, not loose?
- **When did I last clean it?** Be honest.
- **Is the flower dry enough?** Springy, not spongy?

Five yeses and still weak vapour? Time for the next section.

## When should you stop and check the manual or contact the maker?

Stop using the device and check the manual, or contact the maker, if the battery is swollen, dented or shows other damage. Health Canada's lithium-ion battery safety page is blunt about this: don't use batteries that are swollen or dented, have torn wrappers or show other damage, and don't modify or tamper with them.

A few more lines from that page worth taping inside a cupboard door:

- **Charge it where you can see it,** at room temperature, and away from soft surfaces like a couch or bed that can trap heat.
- **Follow the maker's charging instructions,** and don't charge longer than recommended.
- **Use the charger that came with the device.** If you replace it, make sure it's compatible and carries a recognized Canadian certification mark.
- **Store it at room temperature,** somewhere dry and out of sight and reach of children.
- **Dead or damaged battery?** Batteries count as hazardous waste. Check with your municipality on how to dispose of them.

No fix on this page is worth ignoring a swollen or damaged battery. That one goes straight to the manual and the maker.

## Dry herb vaporizer not producing vapor: quick answers

- **Why is my vaporizer not producing vapour at all?** Start with charge, then heat-up time, then a clog.
- **Why is the vapour so thin?** Often a coarse grind, a loose pack, or simply lower settings that make vapour hard to see.
- **Can a dirty vaporizer stop producing vapour?** Yes. Build-up chokes the airflow until a clean opens it back up.
- **Should I change the temperature?** Follow your device's settings and manual.

## Bring your device questions to O'Connor Drive

A dry herb vaporizer not producing vapor is rarely a lost cause. Work the checklist, keep it clean, keep the battery healthy, and most problems sort themselves out. Still stuck? Find us at GAS CITY CANNABIS, 985 O'Connor Dr, East York. Here's [how to find the store](/visit). Adults 19+ only.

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

export const ARTICLE_DESCRIPTION = "Before you blame the device, the weather or the universe, take a breath: a dry herb vaporizer not producing vapor is usually a small, fixable thing.";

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
