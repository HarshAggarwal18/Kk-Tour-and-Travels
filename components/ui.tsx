import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { site, faq, chapters } from "../data/site";
import buildings from "../data/buildings.json";
import stops from "../data/stops.json";
export function Art({
  id,
  cls = "mascot",
  alt = "Golu, your illustrated guide",
}: {
  id: string;
  cls?: string;
  alt?: string;
}) {
  return (
    <img
      src={site.basePath + "/assets/" + id + ".webp"}
      alt={alt}
      className={cls}
      loading={cls === "figure" ? "eager" : "lazy"}
    />
  );
}
export function Quote({ query = "" }: { query?: string }) {
  return (
    <Link className="wa" href={"/plan/" + query}>
      <MessageCircle />
      Plan & request a fare
    </Link>
  );
}
export function Call() {
  return (
    <Link
      className="row call"
      aria-label="Call us"
      href={site.phone ? "tel:+" + site.phone : "/contact/"}
    >
      <Phone />
      Call us
    </Link>
  );
}
export function More({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="textlink" href={"/" + to + (to.includes("?") ? "" : "/")}>
      {children}
      <ArrowRight />
    </Link>
  );
}
export function Rail({
  active = 0,
  slow = false,
  days = 10,
}: {
  active?: number;
  slow?: boolean;
  days?: number;
}) {
  return (
    <section className="routebar" aria-label="Follow the yatra">
      <div className="trail shell">
        {chapters.map((key, i) => (
          <Link
            key={key}
            href={"/" + key + "/"}
            className={i === active ? "here" : ""}
          >
            <svg
              className="temple"
              viewBox="0 -3 78 51"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
            >
              <path d={buildings[i]} />
            </svg>
            <span className="pin" />
            <strong>{stops[i][0]}</strong>
            <small>
              {
                [
                  "Pickup",
                  "Days 1–2",
                  "Days 3–4",
                  slow ? "Days 5–8" : "Days 5–7",
                  slow ? "Days 9–10" : "Days 8–9",
                  "Return · Day " + days,
                ][i]
              }
            </small>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function Questions() {
  return (
    <section className="fares">
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <More to="yatra-registration-help">Official registration links</More>
    </section>
  );
}
export function Panel({
  title,
  tag,
  art,
  children,
}: {
  title: string;
  tag: string;
  art: string;
  children: React.ReactNode;
}) {
  return (
    <section className="shell content cols formpage">
      <div>
        <div className="cap">{tag}</div>
        <h1>{title}</h1>
        <Art id={art} />
      </div>
      <div className="formbox">{children}</div>
    </section>
  );
}
