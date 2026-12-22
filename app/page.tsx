import { readFileSync } from "node:fs";
import Script from "next/script";
import { faq, itinerary, fleet, site, trips, fareRange } from "../data/site";
import { meta } from "../data/meta";

export const metadata = {
  ...meta(
    "",
    "Char Dham Yatra by private taxi from Haridwar",
    "Follow the four shrines day by day. Choose a private taxi, compare travel times and request a written fare for your family from Haridwar.",
  ),
  openGraph: {
    ...meta(
      "",
      "Char Dham, apni raftaar se.",
      "Four temples and the road from Haridwar.",
    ).openGraph,
    images: site.url ? [site.url + "/share.jpg"] : [],
  },
};
const links = [
  ["plan", "Request a fare"],
  ["vehicles-fares", "Compare taxis"],
  ["pickup", "Pickup points"],
  ["senior-citizen-char-dham", "Senior Yatra"],
  ["family-updates", "Family updates"],
  ...trips.map(([slug, name]) => [slug, name]),
  ["char-dham-taxi-delhi", "From Delhi"],
  ["tempo-traveller-char-dham", "Group trips"],
  ["taxi-hotel-packages", "Hotel requests"],
  ["before-you-go", "Packing list"],
  ["yatra-registration-help", "Registration"],
  ["faq", "FAQs"],
  ["about", "About"],
  ["contact", "Contact"],
  ["terms-cancellation-refund", "Booking terms"],
  ["privacy-policy", "Privacy"],
  ["sources", "Photo credits"],
];
const escapeHtml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export default function Home() {
  // Render the supplied static story on the server. Only the map and controls need JS.
  const fields: Record<string, string> = {
    defaultCar: escapeHtml(fleet[1].name),
    brand: escapeHtml(site.name),
    phone: site.phone,
    whatsapp: site.whatsapp,
    contacts: `<p>${escapeHtml(site.contact)} · ${escapeHtml(site.address)}<br><a href="mailto:${escapeHtml(site.email)}">${escapeHtml(site.email)}</a></p>`,
    lead: escapeHtml(site.lead),
    payment: escapeHtml(site.payment),
    cancel: escapeHtml(site.cancellation),
    person: escapeHtml(site.contact),
    fallback: `<h2>Char Dham by road</h2><a href="tel:+${site.phone}">Call +${site.phone}</a> · <a href="https://wa.me/${site.whatsapp}">WhatsApp</a><ol>${itinerary.map(([t]) => "<li>" + escapeHtml(t) + "</li>").join("")}</ol><a href="vehicles-fares/">Compare vehicles</a>`,
    faq: faq
      .map(
        ([q, a]) =>
          `<details><summary>${escapeHtml(q)}<svg class="ico" aria-hidden="true"><use href="#i-plus"/></svg></summary><p>${escapeHtml(a)}</p></details>`,
      )
      .join(""),
    includes: escapeHtml(site.includes),
    excludes: escapeHtml(site.excludes),
    terms: escapeHtml(site.note + " " + site.gst),
    daily: site.showPrices ? "Estimated fare" : "Request a quote",
    cars: fleet
      .map(
        ({ name, max, low, high }, i) =>
          `<label><input type="radio" name="car" data-cap="${max}" data-low="${site.showPrices ? low : 0}" data-high="${site.showPrices ? high : 0}" value="${i}" ${i === 1 ? "checked" : ""}><span><b>${escapeHtml(name)}</b><small>Up to ${max} travellers</small>${site.showPrices ? `<i>${fareRange(i, 1)} / day</i>` : ""}</span></label>`,
      )
      .join(""),
    links:
      '<nav aria-label="All services">' +
      links
        .map(([slug, name]) => `<a href="${slug}/">${escapeHtml(name)}</a>`)
        .join("") +
      "</nav>",
  };
  const html = readFileSync("story/home.html", "utf8").replace(
    /{{(\w+)}}/g,
    (_, key) => fields[key],
  );
  return (
    <>
      <link
        rel="stylesheet"
        href={site.basePath + "/css/fonts.css"}
        precedence="base"
      />
      <link
        rel="stylesheet"
        href={site.basePath + "/css/style.css"}
        precedence="base"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TaxiService",
            name: site.name,
            url: site.url,
            telephone: "+" + site.phone,
            areaServed: "Uttarakhand, India",
            email: site.email,
            address: site.address,
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script type="module" src={site.basePath + "/js/main.js"} />
    </>
  );
}
