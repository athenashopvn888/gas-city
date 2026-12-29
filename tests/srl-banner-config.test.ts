import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  SRL_DEFAULT_HREF,
  SRL_STORE_IDS,
  resolveSixRedLeafBannerConfig,
} from "../app/lib/sixRedLeafBannerConfig.ts";

const hook = readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const banner = readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const navbar = readFileSync("app/components/Navbar.tsx", "utf8");

test("SRL banner starts hidden so the first paint cannot flash it", () => {
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.match(hook, /useState<SixRedLeafBannerConfig>\(HIDDEN_SRL_BANNER_CONFIG\)/);
  assert.match(banner, /if \(isTvBoardPath\(pathname\) \|\| !srl\.visible\) return null/);
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
});

test("SRL banner stays hidden unless the config explicitly enables this store", () => {
  assert.deepEqual(resolveSixRedLeafBannerConfig(null), HIDDEN_SRL_BANNER_CONFIG);
  assert.deepEqual(resolveSixRedLeafBannerConfig([]), HIDDEN_SRL_BANNER_CONFIG);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{}]), HIDDEN_SRL_BANNER_CONFIG);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: false }]), HIDDEN_SRL_BANNER_CONFIG);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: "true" }]), HIDDEN_SRL_BANNER_CONFIG);
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "GCC01" }]),
    HIDDEN_SRL_BANNER_CONFIG,
  );
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["gcc01"] }]).visible,
    false,
  );
});

test("SRL banner shows only after a successful explicit enable and keeps href/image overrides", () => {
  assert.deepEqual(SRL_STORE_IDS, ["GCC", "GCC01", "gas-city"]);
  assert.deepEqual(resolveSixRedLeafBannerConfig([{ enabled: true }]), {
    visible: true,
    href: SRL_DEFAULT_HREF,
    desktopImage: null,
    mobileImage: null,
  });
  assert.deepEqual(
    resolveSixRedLeafBannerConfig([
      {
        enabled: true,
        disabled_stores: ["OTHER"],
        href: " https://sixredleaf.com/custom ",
        desktop_image: " https://cdn.example/desktop.webp ",
        mobile_image: " https://cdn.example/mobile.webp ",
      },
    ]),
    {
      visible: true,
      href: "https://sixredleaf.com/custom",
      desktopImage: "https://cdn.example/desktop.webp",
      mobileImage: "https://cdn.example/mobile.webp",
    },
  );
});
