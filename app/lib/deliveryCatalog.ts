import menu from "../delivery/delivery-menu.json";
import { DELIVERY_STORE_ID, resolveDeliveryMenu, validDeliveryProducts, type DeliveryProduct } from "./deliveryMenu";

const CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${encodeURIComponent(DELIVERY_STORE_ID)}`;

const snapshot = validDeliveryProducts(menu.products);

const memory = globalThis as typeof globalThis & { __gccDeliveryLastGood?: DeliveryProduct[] };

function readSaved(): DeliveryProduct[] | null {
  const saved = memory.__gccDeliveryLastGood;
  return saved && saved.length > 0 ? saved : null;
}

/**
 * Server read of this store's catalog.
 * A usable payload is remembered for this process.
 * A later failed or unusable read serves that menu, then the shipped snapshot.
 */
export async function getDeliveryCatalog(): Promise<DeliveryProduct[]> {
  const saved = readSaved();
  let status = 0;
  let data: unknown = null;
  try {
    const response = await fetch(CATALOG_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(15000),
    });
    status = response.status;
    const text = await response.text();
    try {
      data = JSON.parse(text) as unknown;
    } catch {
      data = null;
    }
  } catch {
    status = 0;
    data = null;
  }
  const decided = resolveDeliveryMenu<DeliveryProduct>({
    status,
    data,
    storeId: DELIVERY_STORE_ID,
    saved,
    snapshot,
  });
  if (decided.source === "live" && decided.saved) memory.__gccDeliveryLastGood = decided.saved;
  else console.warn(`[delivery] catalog could not be used; serving the ${decided.source === "saved" ? "last good menu" : "shipped snapshot"}`);
  return decided.products;
}
