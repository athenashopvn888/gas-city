import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolveDeliveryMenu, validDeliveryProducts, type DeliveryProduct } from "../app/lib/deliveryMenu.ts";

const STORE = "GCC01";

function product(id: string): DeliveryProduct {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    category: "Indica",
    strain: "Indica",
    thc: "30%",
    effects: [],
    description: null,
    images: [],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(String(index + 1))),
    ...extra,
  };
}

const snapshot = [product("snapshot")];

test("a 49-product catalog is the live menu", () => {
  const decided = resolveDeliveryMenu({ status: 200, data: catalog(49), storeId: STORE, saved: null, snapshot });
  assert.equal(decided.source, "live");
  assert.equal(decided.products.length, 49);
  assert.equal(decided.products[0]?.publicProductId, "1");
  assert.equal(decided.saved?.length, 49);
});

test("a failed fetch serves the last good menu, then the shipped snapshot", () => {
  const live = resolveDeliveryMenu({ status: 200, data: catalog(49), storeId: STORE, saved: null, snapshot });
  const failed = resolveDeliveryMenu({ status: 500, data: { ok: false, storeId: STORE }, storeId: STORE, saved: live.saved, snapshot });
  assert.equal(failed.source, "saved");
  assert.equal(failed.products.length, 49);
  assert.equal(failed.products[0]?.publicProductId, "1");
  const cold = resolveDeliveryMenu({ status: 0, data: null, storeId: STORE, saved: null, snapshot });
  assert.equal(cold.source, "snapshot");
  assert.equal(cold.products.length, 1);
  assert.equal(cold.products[0]?.publicProductId, "snapshot");
});

test("another store, an empty list, and a short catalog floor are not required", () => {
  const live = resolveDeliveryMenu({ status: 200, data: catalog(49), storeId: STORE, saved: null, snapshot });
  const other = resolveDeliveryMenu({
    status: 200,
    data: { ok: true, storeId: "OTHER", products: [product("other-store")] },
    storeId: STORE,
    saved: live.saved,
    snapshot,
  });
  assert.equal(other.source, "saved");
  assert.equal(other.products.length, 49);
  assert.ok(other.products.every((item) => item.publicProductId !== "other-store"));
  const empty = resolveDeliveryMenu({ status: 200, data: catalog(0), storeId: STORE, saved: null, snapshot });
  assert.equal(empty.source, "snapshot");
  const one = resolveDeliveryMenu({ status: 200, data: catalog(1), storeId: STORE, saved: null, snapshot });
  assert.equal(one.source, "live");
  assert.equal(one.products.length, 1);
});

test("the shipped snapshot stays a usable fallback menu", () => {
  const menu = JSON.parse(readFileSync(new URL("../app/delivery/delivery-menu.json", import.meta.url), "utf8")) as { products: unknown };
  const products = validDeliveryProducts(menu.products);
  assert.equal(products.length, 63);
  const decided = resolveDeliveryMenu({ status: 502, data: null, storeId: STORE, saved: null, snapshot: products });
  assert.equal(decided.source, "snapshot");
  assert.equal(decided.products.length, 63);
});

test("the delivery loader no longer rejects a catalog under 50 products", () => {
  const page = readFileSync(new URL("../app/delivery/DeliveryContent.tsx", import.meta.url), "utf8");
  const loader = readFileSync(new URL("../app/lib/deliveryCatalog.ts", import.meta.url), "utf8");
  const parser = readFileSync(new URL("../app/lib/deliveryMenu.ts", import.meta.url), "utf8");
  const source = `${page}\n${loader}\n${parser}`;
  assert.doesNotMatch(source, /length >= 50|MIN_PRODUCTS/);
  assert.match(loader, /__gccDeliveryLastGood/);
  assert.match(parser, /source: "snapshot"/);
  assert.match(page, /store=GCC01|DELIVERY_STORE_ID/);
});
