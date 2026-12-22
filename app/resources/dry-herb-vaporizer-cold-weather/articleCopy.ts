export const ARTICLE_PATH = "/resources/dry-herb-vaporizer-cold-weather";
export const ARTICLE_CANONICAL = "https://www.gascitycannabis.com" + ARTICLE_PATH;
export const ARTICLE_DATE = "2026-12-22";

export const ARTICLE_MARKDOWN = `# Dry Herb Vaporizer Cold Weather Guide: Keep Your Device Happy When Toronto Freezes

Last checked: 2026-12-16

It's minus something outside, the wind's coming sideways down O'Connor, and your vaporizer has been riding in your outer coat pocket since you left the house. You press the button. It blinks. It thinks about it. It takes forever. Sound familiar? Here's the short version of the dry herb vaporizer cold weather story: yes, you can use one in winter, but a cold battery may drain faster and the device may take longer to heat. Keep it warm in an inside pocket and let it come up to room temperature before you use or charge it. GAS CITY CANNABIS has the full winter routine below. Adults 19+ only.

## Does cold weather affect a dry herb vaporizer?

Yes, cold weather affects a dry herb vaporizer, mostly through its battery: a cold battery may run down quicker and the device may take longer to reach its heat. Canada's National Research Council puts the battery side plainly in its lithium-ion safety primer: at lower temperature, "the available capacity will be lower."

Most portable dry herb vaporizers run on rechargeable lithium-ion batteries. Health Canada's battery-safety page says to store lithium-ion batteries at room temperature, in a dry place. A frozen coat pocket at a bus stop is neither.

What you may notice when the device is cold:

- **Slower warm-up.** It takes longer to say it's ready.
- **Faster drain.** The battery indicator drops quicker than usual.

If the cold is the only problem, warming the device up is the first fix to try.

## Why won't my vaporizer heat up in the cold, and is it safe to charge it right away?

Your vaporizer may not heat up in the cold because a cold battery has less capacity to give, and no, don't charge it right away: let it warm up to room temperature first.

Health Canada says to charge lithium-ion batteries at room temperature, where you can see them, and away from soft surfaces like a couch or bed that can trap heat. In its advice for larger battery systems, it puts it even more bluntly: bring batteries to room temperature before using them, and do not attempt to charge them in below-zero temperatures. The NRC primer says the same for batteries in general: wait until the battery reaches room temperature before charging, unless the operating instructions explicitly allow otherwise. Always follow the manufacturer's charging instructions, and use the charger that came with the device.

The East York winter version:

1. **Come inside.**
2. **Leave the vaporizer on a table at room temperature.** Not on the radiator. Not in front of a space heater.
3. **Wait until it feels like room temperature in your hand.**
4. **Then plug it in, with its own charger, somewhere you can keep an eye on it.**

If your vaporizer won't heat up in the cold even after it's warmed up indoors, the cause may be something else entirely. That's a separate troubleshooting job, and we cover it in [why is my dry herb vaporizer not producing vapour?](/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor)

## What should you do when you bring a cold vaporizer inside?

When you bring a cold vaporizer inside, let it sit and warm up gradually before you use or charge it, and wipe away any moisture that forms on it.

Here's why. Bring a cold object into a warm, humid room and moisture can form on its surface, the same way your glasses fog up when you walk into a warm shop. The NRC primer flags exactly this: condensation may form on batteries taken out of cold storage. Health Canada's battery page specifically says not to let moisture form on either end of a battery's terminals.

So:

- **Give it time.** Don't open it up or start a session the second you walk in.
- **Check for moisture.** If you see damp on the outside, wipe it with a dry cloth.
- **Keep the charging port dry.** Don't plug anything into a damp port.
- **Leave the mouthpiece and chamber closed** until the device has warmed up.

## Simple winter habits for your vaporizer

The smartest winter move is keeping the device from getting cold in the first place. A few habits go a long way:

- **Inside pocket, always.** Let body heat do the work: a jacket's inner pocket keeps it closer to room temperature than an outer pocket ever will.
- **Don't leave it in a cold car.** Health Canada says not to leave batteries in a hot or cold car. That's a battery-care line, full stop.
- **Store it at room temperature at home.** Not by the front door, not on a frosty windowsill.
- **Keep it clean.** Our guide on [how to clean a dry herb vaporizer](/resources/how-to-clean-a-dry-herb-vaporizer) covers the routine.
- **Pack it properly.** See [how to pack a dry herb vaporizer](/resources/how-to-pack-a-dry-herb-vaporizer).
- **Check the battery.** Health Canada says not to use batteries that are swollen, dented or damaged. If your device's battery looks off, stop using it.
- **Out of sight and reach of children.** Health Canada lists this for batteries too, and it goes double for anything holding flower.

## Quick answers on dry herb vaporizer cold weather use

- **Can I use my vaporizer outside in winter?** Yes, but keep it warm in an inside pocket between uses and expect it to be slower.
- **Vaporizer battery cold and dead?** Let it warm up indoors to room temperature before charging.
- **Does cold weather affect a vaporizer?** Mostly through the battery: cold means less available capacity.
- **Can I warm it on the radiator?** No. Room temperature, gradually.

## Warm up on O'Connor

That's the dry herb vaporizer cold weather playbook: keep it close to your body, warm it up before charging, and keep it dry. If you've got questions about your device this winter, drop in to GAS CITY CANNABIS at 985 O'Connor Dr in East York. Adults 19+ only.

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

export const ARTICLE_DESCRIPTION = "Keep it warm in an inside pocket and let it come up to room temperature before you use or charge it.";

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
