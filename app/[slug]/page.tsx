import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Art, More, Quote, Questions, Panel, Rail } from "../../components/ui";
import {
  Fares,
  Family,
  Planner,
  Itinerary,
  Checklist,
} from "../../components/tools";
import { meta } from "../../data/meta";
import { site, chapters, trips, faq } from "../../data/site";
import { pages, information } from "../../data/pages";
import stops from "../../data/stops.json";
import refs from "../../data/sources.json";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug: s } = await params;
  return meta(
    s,
    pages[s],
    information[s]?.[2] ||
      trips.find((t) => t[0] === s)?.[4] ||
      stops[chapters.indexOf(s)]?.[4] ||
      pages[s] +
        " for a private family yatra in Uttarakhand. Plan your journey and request a written taxi quote.",
  );
}
export default async function Page({ params }: Props) {
  const { slug: s } = await params;
  if (s === "plan")
    return (
      <Suspense fallback={<p>Loading your planner…</p>}>
        <Planner />
      </Suspense>
    );
  if (s === "vehicles-fares") return <Fares />;
  if (s === "senior-citizen-char-dham") return <Itinerary />;
  if (s === "before-you-go") return <Checklist />;
  if (s === "family-updates") return <Family />;
  if (s === "faq")
    return (
      <Panel tag="Travel advice" title="Before you leave." art="a7">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faq.map(([name, text]) => ({
                "@type": "Question",
                name,
                acceptedAnswer: { "@type": "Answer", text },
              })),
            }),
          }}
        />
        <Questions />
        <Quote />
      </Panel>
    );
  if (s === "pickup")
    return (
      <Panel title="Where should we meet?" tag="Haridwar · Pickup" art="a4">
        <h3>Railway station</h3>
        <p>
          Include the train number and arrival time. Agree on an exact gate and
          a backup number.
        </p>
        <Quote query="?point=Railway%20station" />
        <h3>Hotel doorstep</h3>
        <p>
          Share your hotel name and check-out time. Narrow lanes near the ghats
          can mean a short walk to the taxi.
        </p>
        <Quote query="?point=Hotel" />
        <More to="plan">Other city or meeting point</More>
      </Panel>
    );
  if (s === "sources")
    return (
      <section className="shell content sources">
        <h1>Travel notes & credits</h1>
        {refs.sources.map(([t, u, d]) => (
          <div key={t}>
            <a href={u}>{t}</a>
            <p>{d}</p>
          </div>
        ))}
        <h2>Wikimedia Commons</h2>
        <p>
          Photos are resized and cropped under the linked licences. Pictured
          people are not identified as customers.
        </p>
        {refs.credits.map(([k, t, n, u, l, v]) => (
          <p key={k}>
            <a href={u}>{t}</a> by {n} · <a href={v}>{l}</a>
          </p>
        ))}
        <Quote />
      </section>
    );
  const j = chapters.indexOf(s);
  if (j >= 0) {
    const [name, date, key, label, description, tip, next] = stops[j];
    return (
      <>
        <div className="wstory">
          <div className="shell wpage">
            <div className="archive">
              <figure className="where">
                <Art
                  cls="photo"
                  id={key}
                  alt={refs.credits.find((c) => c[0] === key)?.[1]}
                />
              </figure>
              <Art cls="pilgrim" id={"d" + [5, 1, 2, 3, 4, 6][j]} />
              <span>{label}</span>
            </div>
            <section>
              <div className="cap">
                Chapter 0{j + 1} · {date}
              </div>
              <h1>{name}</h1>
              <p className="sub">{description}</p>
              <div className="detail">
                <strong className="hint">Golu’s route note</strong>
                <p>{tip}</p>
              </div>
              <More to={chapters[j + 1] || "vehicles-fares"}>
                {j === 5 ? next : "Next · " + next}
              </More>
            </section>
          </div>
          <Rail active={j} />
        </div>
        <div className="shell stepbar">
          <More to="pickup">Plan pickup</More>
          <More to="senior-citizen-char-dham">Daily itinerary</More>
          <Quote />
        </div>
      </>
    );
  }
  const i = trips.findIndex((t) => t[0] === s);
  if (i >= 0) {
    const [, title, time, img, description] = trips[i];
    return (
      <section className="shell readmore">
        <figure>
          <Art id={img} cls="photo" alt={title + " journey"} />
        </figure>
        <div>
          <div className="cap">Haridwar · {time}</div>
          <h1>{title} taxi</h1>
          <p>{description}</p>
          <Quote query={"?trip=" + i} />
          <More to={i === 0 ? "senior-citizen-char-dham" : "vehicles-fares"}>
            {i === 0 ? "See each day" : "Choose a vehicle"}
          </More>
        </div>
      </section>
    );
  }
  if (!information[s]) notFound();
  const [title, art, lead, detail] = information[s];
  return (
    <Panel tag={site.name} title={title} art={art}>
      <p>{lead}</p>
      <p>{detail}</p>
      {["about", "contact", "terms-cancellation-refund"].includes(s) && (
        <address
          style={{
            fontStyle: "normal",
            lineHeight: 1.65,
            overflowWrap: "anywhere",
          }}
        >
          <strong>{site.contact}</strong>
          <br />
          {site.address}
          <br />
          <a href={"mailto:" + site.email}>{site.email}</a>
          <br />
          <a href={"https://wa.me/" + site.whatsapp}>
            WhatsApp +{site.whatsapp}
          </a>
        </address>
      )}
      {s === "contact" &&
        (site.phone ? (
          <a className="textlink" href={"tel:+" + site.phone}>
            Call +{site.phone}
          </a>
        ) : (
          <p>
            Phone support is not yet connected. You can still prepare a trip
            request.
          </p>
        ))}
      {s === "yatra-registration-help" && (
        <a className="textlink" href={refs.sources[6][1]}>
          Tourist Care Uttarakhand ↗
        </a>
      )}
      <Quote
        query={
          s === "char-dham-taxi-delhi"
            ? "?city=Delhi"
            : s === "taxi-hotel-packages"
              ? "?hotel=yes"
              : s === "tempo-traveller-char-dham"
                ? "?car=3"
                : ""
        }
      />
      <More to="vehicles-fares">Compare vehicles</More>
    </Panel>
  );
}
