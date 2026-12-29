import { ARTICLE_H1 as PACKAGING_H1, ARTICLE_PATH as PACKAGING_PATH } from "../../resources/cannabis-packaging-recycling-toronto/articleCopy.ts";
import { ARTICLE_H1 as STORAGE_H1, ARTICLE_PATH as STORAGE_PATH } from "../../resources/cannabis-storage-accessories-glossary/articleCopy.ts";
import { ARTICLE_H1 as VAPORIZER_H1, ARTICLE_PATH as VAPORIZER_PATH } from "../../resources/how-to-clean-a-dry-herb-vaporizer/articleCopy.ts";
import { ARTICLE_H1 as RED_CONGOLESE_H1, ARTICLE_PATH as RED_CONGOLESE_PATH } from "../../resources/red-congolese-strain/articleCopy.ts";
import { ARTICLE_H1 as NECTAR_COLLECTOR_H1, ARTICLE_PATH as NECTAR_COLLECTOR_PATH } from "../../resources/what-is-a-nectar-collector/articleCopy.ts";
import { ARTICLE_H1 as PIPE_SCREEN_H1, ARTICLE_PATH as PIPE_SCREEN_PATH } from "../../resources/do-you-need-a-screen-in-a-pipe/articleCopy.ts";
import { ARTICLE_H1 as VAPORIZER_PACK_H1, ARTICLE_PATH as VAPORIZER_PACK_PATH } from "../../resources/how-to-pack-a-dry-herb-vaporizer/articleCopy.ts";
import { ARTICLE_H1 as VAPORIZER_NO_VAPOR_H1, ARTICLE_PATH as VAPORIZER_NO_VAPOR_PATH } from "../../resources/why-is-my-dry-herb-vaporizer-not-producing-vapor/articleCopy.ts";
import { ARTICLE_H1 as VAPORIZER_COLD_WEATHER_H1, ARTICLE_PATH as VAPORIZER_COLD_WEATHER_PATH } from "../../resources/dry-herb-vaporizer-cold-weather/articleCopy.ts";
import { ARTICLE_H1 as VAPORIZER_TEMPERATURE_H1, ARTICLE_PATH as VAPORIZER_TEMPERATURE_PATH } from "../../resources/dry-herb-vaporizer-temperature-guide/articleCopy.ts";
import { RESOURCE_PAGES } from "../../resources/resourceData.ts";
import type { CodedArticleLink } from "./articles.ts";

/** Coded /resources pages. A fleet article with the same slug is omitted. */
export function codedArticleLinks(): CodedArticleLink[] {
  const fromResources = RESOURCE_PAGES.filter((page) => page.slug).map((page) => ({
    slug: page.slug,
    title: page.title,
    href: `/resources/${page.slug}`,
  }));
  const extras: CodedArticleLink[] = [
    {
      slug: PACKAGING_PATH.replace(/^\/resources\//, ""),
      title: PACKAGING_H1,
      href: PACKAGING_PATH,
    },
    {
      slug: STORAGE_PATH.replace(/^\/resources\//, ""),
      title: STORAGE_H1,
      href: STORAGE_PATH,
    },
    {
      slug: VAPORIZER_PATH.replace(/^\/resources\//, ""),
      title: VAPORIZER_H1,
      href: VAPORIZER_PATH,
    },
    {
      slug: RED_CONGOLESE_PATH.replace(/^\/resources\//, ""),
      title: RED_CONGOLESE_H1,
      href: RED_CONGOLESE_PATH,
    },
    {
      slug: NECTAR_COLLECTOR_PATH.replace(/^\/resources\//, ""),
      title: NECTAR_COLLECTOR_H1,
      href: NECTAR_COLLECTOR_PATH,
    },
    {
      slug: PIPE_SCREEN_PATH.replace(/^\/resources\//, ""),
      title: PIPE_SCREEN_H1,
      href: PIPE_SCREEN_PATH,
    },
    {
      slug: VAPORIZER_PACK_PATH.replace(/^\/resources\//, ""),
      title: VAPORIZER_PACK_H1,
      href: VAPORIZER_PACK_PATH,
    },
    {
      slug: VAPORIZER_NO_VAPOR_PATH.replace(/^\/resources\//, ""),
      title: VAPORIZER_NO_VAPOR_H1,
      href: VAPORIZER_NO_VAPOR_PATH,
    },
    {
      slug: VAPORIZER_COLD_WEATHER_PATH.replace(/^\/resources\//, ""),
      title: VAPORIZER_COLD_WEATHER_H1,
      href: VAPORIZER_COLD_WEATHER_PATH,
    },
    {
      slug: VAPORIZER_TEMPERATURE_PATH.replace(/^\/resources\//, ""),
      title: VAPORIZER_TEMPERATURE_H1,
      href: VAPORIZER_TEMPERATURE_PATH,
    },
  ];
  const seen = new Set(fromResources.map((page) => page.slug));
  return [...fromResources, ...extras.filter((page) => !seen.has(page.slug))];
}
