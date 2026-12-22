import Link from "next/link";
import { MapPin } from "lucide-react";
import { Art, More, Quote, Rail, Questions } from "../components/ui";
import { trips, site, range } from "../data/site";
import { meta } from "../data/meta";
export const metadata = meta(
  "",
  "Char Dham Yatra taxi from Haridwar",
  "Compare private taxis, follow the four shrines and plan a 10 or 12 day journey with your parents.",
);
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TaxiService",
            name: site.name,
            url: site.url,
            areaServed: "Uttarakhand, India",
          }).replaceAll("<", "\\u003c"),
        }}
      />
      <div className="hero first">
        <div className="engraving" />
        <section className="shell scene">
          <div className="lead">
            <div className="cap">Char Dham Yatra · Private taxi</div>
            <h1>
              Char Dham,
              <br />
              <i>apni raftaar se.</i>
            </h1>
            <p>
              Start by the Ganga in Haridwar. Take ten days for the four dhams,
              or add two for a gentler pace.
            </p>
            <div className="actions">
              <Quote />
              <More to="haridwar">Begin in Haridwar</More>
            </div>
          </div>
          <div className="vision">
            <svg viewBox="0 0 630 600" className="rays" aria-hidden>
              {Array.from({ length: 81 }, (_, i) => (
                <path
                  key={i}
                  d={"M340 82V" + (i % 2 ? 44 : 21)}
                  stroke="currentColor"
                  transform={`rotate(${i * 2.2 - 88} 340 308)`}
                />
              ))}
            </svg>
            <div className="door">
              <img
                src={site.basePath + "/assets/0.webp"}
                alt="Kedarnath temple below the snow peaks"
                fetchPriority="high"
              />
              <span className="place">
                <MapPin />
                Kedarnath
              </span>
            </div>
            <Link href="/about/" className="welcome">
              <Art id="a1" cls="figure" />
              <span>
                Namaste, I’m Golu
                <svg
                  viewBox="0 0 56 42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M3 4 Q34 9 23 17 Q10 23 14 12 Q25 -1 46 37 M36 33L47 38 49 26" />
                </svg>
              </span>
            </Link>
          </div>
        </section>
        <Rail />
      </div>
      <div className="stepbar shell">
        <More to="pickup">Haridwar pickup</More>
        <More to="senior-citizen-char-dham">Choose your pace</More>
        <More to="vehicles-fares">
          10-day Ertiga · {range(1)} · GST pending
        </More>
      </div>
      <section className="shell readmore divider">
        <figure>
          <Art id="gar47" cls="photo" alt="Pilgrims on the Kedarnath trail" />
        </figure>
        <div>
          <div className="cap">The third shrine</div>
          <h2>
            Beyond
            <br />
            <i>the last bend.</i>
          </h2>
          <p>
            From Gaurikund, follow the sound of pony bells. Around the bend,
            Kedarnath rises against the snow.
          </p>
          <More to="kedarnath">Where the taxi stops</More>
        </div>
      </section>
      <div className="mint">
        <div className="shell trio">
          {[
            ["pickup", "a4", "Your first morning", "Choose a pickup point."],
            [
              "senior-citizen-char-dham",
              "a9",
              "Time for chai",
              "See where two extra days help.",
            ],
            [
              "family-updates",
              "a6",
              "A message home",
              "Read an evening update.",
            ],
          ].map(([s, a, t, p]) => (
            <Link key={s} href={"/" + s + "/"}>
              <Art id={a} />
              <h3>{t}</h3>
              <p>{p}</p>
            </Link>
          ))}
        </div>
      </div>
      <section className="shell content cols">
        <div>
          <div className="cap">Your route</div>
          <h2>
            Which <i>journey?</i>
          </h2>
          {trips.map(([s, t, d]) => (
            <More key={s} to={s}>
              {t} · {d}
            </More>
          ))}
          <More to="char-dham-taxi-delhi">From Delhi</More>
        </div>
        <div>
          <Art id="a2" />
          <h3>A fare for your family</h3>
          <p>
            Compare whole-vehicle estimates. Ask for a written total before
            paying an advance.
          </p>
          <More to="vehicles-fares">Compare five vehicles</More>
          <More to="tempo-traveller-char-dham">Group travel</More>
          <More to="taxi-hotel-packages">Taxi and hotel enquiries</More>
          <Quote />
        </div>
      </section>
      <section className="mint">
        <div className="shell content cols">
          <div>
            <h2>
              Before you <i>leave.</i>
            </h2>
            <More to="drivers-safety">Check your driver</More>
            <More to="terms-cancellation-refund">Before you pay</More>
            <More to="reviews">Verify the booking</More>
            <p>
              Choose a route, share your dates, review a written fare, verify
              the operator and confirm your pickup.
            </p>
          </div>
          <Questions />
        </div>
      </section>
    </>
  );
}
