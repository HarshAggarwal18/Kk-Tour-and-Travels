import { pages } from "../data/pages";
import { site } from "../data/site";
export const dynamic = "force-static";
export default function sitemap() {
  return site.url
    ? ["", ...Object.keys(pages)].map((s) => ({
        url: site.url + "/" + (s ? s + "/" : ""),
      }))
    : [];
}
