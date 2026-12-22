import { site } from "./site";
import type { Metadata } from "next";
export function meta(
  slug: string,
  name: string,
  description: string,
): Metadata {
  const title = name + " | " + site.name;
  const url = site.url
    ? site.url + (slug ? "/" + slug + "/" : "/")
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: site.url ? [site.url + "/assets/0.webp"] : [],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
