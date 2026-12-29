import { SHOW_CIGARETTES, isCigarettePath } from "./lib/siteConfig";
const withoutCigaretteUrls = (entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap =>
  SHOW_CIGARETTES ? entries : entries.filter((entry) => !isCigarettePath(new URL(entry.url).pathname));

import { getLiveMenu } from "./lib/liveMenu";
import type { MetadataRoute } from "next";
import { DELIVERY_GUIDE_REGISTRY, DELIVERY_GUIDE_STORE } from "./lib/deliveryGuideRegistry";
import { TIER_CONFIG, CATEGORY_CONFIG } from "./lib/products";
import { SEO_PAGES } from "./lib/seoPages";
import { loadFleetArticles } from "./lib/fleet/articles";
import { codedArticleLinks } from "./lib/fleet/codedArticles";
import { RESOURCE_PAGES } from "./resources/resourceData";
import { STRAIN_GUIDES } from "./lib/strainGuides";

// Products come from the same loader as /api/tv-data on every request.
export const dynamic = "force-dynamic";

// ONE product loader (same as /api/tv-data), filled per request by __loadMenuData(). Grok 2026-10-09.
let __menu!: Awaited<ReturnType<typeof getLiveMenu>>;
async function __loadMenuData(): Promise<void> {
  __menu = await getLiveMenu();

}

const BASE = "https://www.gascitycannabis.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    await __loadMenuData();
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/weed-dispensary-toronto`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/hours`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/delivery`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/careers/budtender`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/visit`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/weed-dispensary-oconnor-east-york`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/native-cigarettes-oconnor-east-york`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/nicotine-vape-oconnor-east-york`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
  ];

  const tierPages: MetadataRoute.Sitemap = Object.values(TIER_CONFIG).map((t) => ({
    url: `${BASE}/${t.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  const itemPages: MetadataRoute.Sitemap = Object.values(CATEGORY_CONFIG).map((c) => ({
    url: `${BASE}/items/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const flowerPages: MetadataRoute.Sitemap = __menu.flowers.map((f) => ({
    url: `${BASE}/flower/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const itemDetailPages: MetadataRoute.Sitemap = __menu.items.map((i) => ({
    url: `${BASE}/item/${i.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const resourcePages: MetadataRoute.Sitemap = RESOURCE_PAGES.map((page) => ({
    url: page.slug ? `${BASE}/resources/${page.slug}` : `${BASE}/resources`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: page.slug ? 0.6 : 0.7,
  }));

  const seoPages: MetadataRoute.Sitemap = SEO_PAGES.map((p) => ({
    url: `${BASE}/info/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const deliveryGuidePages: MetadataRoute.Sitemap = DELIVERY_GUIDE_REGISTRY.map((guide) => ({ url: `https://${DELIVERY_GUIDE_STORE.domain}/guides/${guide.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.75 }));
  const strainGuidePages: MetadataRoute.Sitemap = [`${BASE}/guides`, ...STRAIN_GUIDES.map((guide) => `${BASE}/guides/${guide.slug}`)].map((url) => ({ url, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 }));
  const packagingRecyclingArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/cannabis-packaging-recycling-toronto`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const storageAccessoriesArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/cannabis-storage-accessories-glossary`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const vaporizerCleanArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/how-to-clean-a-dry-herb-vaporizer`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const redCongoleseArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/red-congolese-strain`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const nectarCollectorArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/what-is-a-nectar-collector`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const pipeScreenArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/do-you-need-a-screen-in-a-pipe`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const vaporizerPackArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/how-to-pack-a-dry-herb-vaporizer`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const vaporizerNoVaporArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/why-is-my-dry-herb-vaporizer-not-producing-vapor`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const vaporizerColdWeatherArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/dry-herb-vaporizer-cold-weather`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
  const vaporizerTemperatureArticle: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/resources/dry-herb-vaporizer-temperature-guide`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  let fleetArticlePages: MetadataRoute.Sitemap = [];
  try {
    const loaded = await loadFleetArticles();
    if (loaded.ok) {
      const codedSlugs = new Set(codedArticleLinks().map((page) => page.slug));
      fleetArticlePages = loaded.articles.filter((article) => !codedSlugs.has(article.slug)).map((article) => ({
        url: `${BASE}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    fleetArticlePages = [];
  }

  return withoutCigaretteUrls([...deliveryGuidePages, ...strainGuidePages, ...staticPages, ...tierPages, ...itemPages, ...flowerPages, ...itemDetailPages, ...resourcePages, ...seoPages, ...packagingRecyclingArticle, ...storageAccessoriesArticle, ...vaporizerCleanArticle, ...redCongoleseArticle, ...nectarCollectorArticle, ...pipeScreenArticle, ...vaporizerPackArticle, ...vaporizerNoVaporArticle, ...vaporizerColdWeatherArticle, ...vaporizerTemperatureArticle, ...fleetArticlePages]);
}
