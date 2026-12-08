import { business } from "@/data/business";
import { canonical, type PageMeta } from "@/lib/seo";

type HeadMeta =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

/**
 * TanStack Start adaptation of the original Meta component: converts the
 * per-page metadata objects into route `head()` output so titles, descriptions,
 * canonical links and social tags are rendered during SSR as well as on the
 * client.
 */
export function headMeta(meta: PageMeta): {
  meta: HeadMeta[];
  links: { rel: string; href: string }[];
} {
  const fullTitle = meta.absoluteTitle ? meta.title : `${meta.title} | ${business.name}`;
  const url = canonical(meta.path);
  const image = `${business.siteUrl.replace(/\/$/, "")}${meta.image ?? "/images/og.jpg"}`;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: meta.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: business.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: meta.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: fullTitle },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: meta.description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
