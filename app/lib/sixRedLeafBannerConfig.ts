export const SRL_STORE_IDS: string[] = ["GCC", "GCC01", "gas-city"];

export const SRL_DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SRL_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: SRL_DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

function storeIdSet(storeIds: string[]): Set<string> {
  return new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
}

export function resolveSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): SixRedLeafBannerConfig {
  if (!Array.isArray(rows) || rows.length === 0) return HIDDEN_SRL_BANNER_CONFIG;

  const row = rows[0];
  if (!row || typeof row !== "object") return HIDDEN_SRL_BANNER_CONFIG;

  const record = row as Record<string, unknown>;
  if (record.enabled !== true) return HIDDEN_SRL_BANNER_CONFIG;

  if (record.disabled_stores != null && !Array.isArray(record.disabled_stores)) {
    return HIDDEN_SRL_BANNER_CONFIG;
  }

  const disabled = Array.isArray(record.disabled_stores)
    ? record.disabled_stores.map((s) => String(s).trim().toLowerCase())
    : [];
  const mine = storeIdSet(storeIds);
  if (disabled.some((s) => mine.has(s))) return HIDDEN_SRL_BANNER_CONFIG;

  return {
    visible: true,
    href: nonEmpty(record.href) ?? SRL_DEFAULT_HREF,
    desktopImage: nonEmpty(record.desktop_image),
    mobileImage: nonEmpty(record.mobile_image),
  };
}
