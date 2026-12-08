export const DELIVERY_STORE_ID = "GCC01";

const DELIVERY_TIERS = ["SHREDS", "Budget", "BC Premium", "CRAFTS", "Exotics"] as const;

export type DeliveryTier = (typeof DELIVERY_TIERS)[number];
export type DeliveryPriceOption = { key: string; label: string; price: number };
export type DeliveryOffer = {
  kind: "prime_time" | "multi_ounce";
  quantity?: number;
  price?: number;
  bonus?: string;
  perUnitPrice?: number;
  totalPrice?: number;
};
export type DeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: DeliveryTier;
  category: string;
  strain: string;
  thc: string;
  effects: string[];
  description: string | null;
  images: string[];
  priceOptions: DeliveryPriceOption[];
  offers?: DeliveryOffer[];
};

export type DeliveryMenuSource = "live" | "saved" | "snapshot";

export type ResolvedDeliveryMenu<T> = {
  products: T[];
  saved: T[] | null;
  source: DeliveryMenuSource;
};

function isDeliveryTier(value: unknown): value is DeliveryTier {
  return typeof value === "string" && (DELIVERY_TIERS as readonly string[]).includes(value);
}

function isPricedOption(value: unknown): value is DeliveryPriceOption {
  if (!value || typeof value !== "object") return false;
  const option = value as DeliveryPriceOption;
  return typeof option.key === "string"
    && typeof option.label === "string"
    && typeof option.price === "number"
    && Number.isFinite(option.price);
}

/** A menu row the delivery page can render: identity, tier, images, and a price. */
export function isDeliveryProduct(value: unknown): value is DeliveryProduct {
  if (!value || typeof value !== "object") return false;
  const product = value as DeliveryProduct;
  return typeof product.publicProductId === "string"
    && product.publicProductId.length > 0
    && typeof product.name === "string"
    && product.name.trim().length > 0
    && isDeliveryTier(product.tier)
    && typeof product.category === "string"
    && typeof product.strain === "string"
    && typeof product.thc === "string"
    && (typeof product.description === "string" || product.description === null)
    && Array.isArray(product.effects)
    && Array.isArray(product.images)
    && Array.isArray(product.priceOptions)
    && product.priceOptions.some(isPricedOption);
}

export function validDeliveryProducts(raw: unknown): DeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isDeliveryProduct);
}

function record(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function fallback<T>(saved: T[] | null, snapshot: T[]): ResolvedDeliveryMenu<T> {
  if (saved && saved.length > 0) return { products: saved, saved, source: "saved" };
  return { products: snapshot, saved: null, source: "snapshot" };
}

/**
 * One catalog response decides the menu.
 * A same-store payload with any non-empty list of priced products is live.
 * A count floor of 50 rejected the healthy 49-product catalog.
 * Version ids and import times are not store signals.
 * A failed or unusable read keeps the last good menu, then the shipped snapshot.
 */
export function resolveDeliveryMenu<T>(input: {
  status: number;
  data: unknown;
  storeId: string;
  saved: T[] | null;
  snapshot: T[];
}): ResolvedDeliveryMenu<T> {
  const { status, storeId, saved, snapshot } = input;
  const data = record(input.data);
  if (!data) return fallback(saved, snapshot);
  if (data.code === "STORE_NOT_FOUND") return fallback(saved, snapshot);
  if (status < 200 || status >= 300 || data.ok === false) return fallback(saved, snapshot);
  if (data.storeId !== storeId) return fallback(saved, snapshot);
  const products = validDeliveryProducts(data.products) as T[];
  if (products.length === 0) return fallback(saved, snapshot);
  return { products, saved: products, source: "live" };
}
