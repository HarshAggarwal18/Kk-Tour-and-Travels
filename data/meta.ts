import { site } from "./site";
import type { Metadata } from "next";
export function meta(
  slug: string,
  name: string,
  description: string,
): Metadata {
  const title = name + " | " + site.name;
  const url = site.url
    ? new URL(slug ? "/" + slug + "/" : "/", site.url).href
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: site.url ? [new URL("/assets/0.webp", site.url).href] : [],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
