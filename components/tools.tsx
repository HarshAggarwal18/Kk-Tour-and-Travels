"use client";
import { useState, useRef, useEffect } from "react";
import { X, ArrowRight, Menu } from "lucide-react";
import { fareRange, fleet, site, trips } from "../data/site";
import { Art, Quote, Panel, More, Rail } from "./ui";
import { plan } from "../public/js/routes.js";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="menu"
        aria-label="Menu"
        onClick={() => ref.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog ref={ref}>
        <div className="bar">
          <h3>Explore</h3>
          <button aria-label="Close" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
        <div className="menulinks" onClick={() => ref.current?.close()}>
          {children}
        </div>
      </dialog>
    </>
  );
}
function Pace({ days, change }: { days: number; change: (n: number) => void }) {
  return (
    <div className="switch">
      {[10, 11, 12].map((n) => (
        <button
          type="button"
          key={n}
          className={days === n ? "on" : ""}
          aria-pressed={days === n}
          onClick={() => change(n)}
        >
          {n} days
        </button>
      ))}
    </div>
  );
}
export function Itinerary() {
  const [days, set] = useState(12);
  const rows = plan("char", days).map((r) => [
    r.title,
    r.km + " km · " + r.time,
    r.note,
  ]);
  return (
    <>
      <section className="shell content cols">
        <div>
          <div className="cap">Suggested itinerary · Haridwar</div>
          <h1>
            {days === 12 ? "Two extra days." : "Four dhams."}
            <br />
            <i>{days === 12 ? "Room to rest." : days + " days."}</i>
          </h1>
          <Pace days={days} change={set} />
          <p>
            Open each day for approximate driving time and the planned halt.
            Conditions may require extra nights.
          </p>
          {rows.map(([t, d, n], i) => (
            <details key={t}>
              <summary>
                Day {i + 1} · {t}
              </summary>
              <p>
                {d}. {n}
              </p>
            </details>
          ))}
        </div>
        <div>
          <div className="feature">
            <Art id="devp0" cls="photo" alt="River confluence at Devprayag" />
            <Art id="a9" cls="figure" />
            <blockquote>
              <div className="cap">Golu’s note · Devprayag</div>
              <h3>Follow the rivers home.</h3>
              <p>
                The Alaknanda and Bhagirathi meet here. From here, the river is
                called the Ganga.
              </p>
            </blockquote>
          </div>
          <p>
            Allow regular breaks. Check high-altitude suitability with your
            doctor. Confirm daylight access and split any drive exceeding
            permitted driver hours.
          </p>
          <Quote query={"?days=" + days} />
        </div>
      </section>
      <Rail days={days} slow={days === 12} />
    </>
  );
}
export function Fares() {
  const [days, set] = useState(10);
  return (
    <section className="shell content cols fares">
      <div>
        <div className="cap">Taxi only · Haridwar round trip</div>
        <h1>
          One vehicle.
          <br />
          <i>One written fare.</i>
        </h1>
        <Pace days={days} change={set} />
        <p>
          {site.note} {site.gst}
        </p>
        <div className="vehicles">
          {fleet.map((f, i) => (
            <More key={i} to={"plan/?days=" + days + "&car=" + i}>
              <span>
                {f.name}
                <small>Up to {f.max} people</small>
              </span>
              <span>
                {fareRange(i, days) || "Request fare →"}
                {site.showPrices && <small>{fareRange(i, 1)} / day</small>}
              </span>
            </More>
          ))}
        </div>
      </div>
      <div className="receipt">
        <section>
          <Art id="a10" />
          <h3>Your taxi budget</h3>
          <p>Request a total for all {days} days.</p>
        </section>
        <div>
          <h3>What to confirm</h3>
          <details open>
            <summary>Fare details</summary>
            <p>{site.includes}</p>
          </details>
          <details open>
            <summary>Budget separately</summary>
            <p>{site.excludes}</p>
          </details>
          <details>
            <summary>Choosing a vehicle</summary>
            <p>
              Group sizes are suggestions. Ask for recent interior photos,
              luggage capacity, seat layout and boarding height.
            </p>
          </details>
          <Quote query={"?days=" + days} />
        </div>
      </div>
    </section>
  );
}
const cities = ["Haridwar", "Rishikesh", "Dehradun", "Delhi"];
export function Planner() {
  const params = useSearchParams();
  const initCar = fleet[Number(params.get("car") ?? 1)]
    ? Number(params.get("car") ?? 1)
    : 1;
  const [car, setCar] = useState(initCar),
    [count, setCount] = useState(
      Math.min(
        Math.max(1, Math.floor(Number(params.get("people"))) || 4),
        fleet[initCar].max,
      ),
    ),
    [senior, setSenior] = useState(0);
  const [city, setCity] = useState(
    cities.find((c) => c === params.get("city")) || cities[0],
  );
  const [route, setRoute] = useState(
    trips[Number(params.get("trip"))] ? Number(params.get("trip")) : 0,
  );
  const [days, setDays] = useState(
    [10, 11, 12].find((n) => n === Number(params.get("days"))) || 10,
  );
  const [date, setDate] = useState(""),
    [draft, setDraft] = useState(""),
    [review, setReview] = useState(false),
    [copied, setCopied] = useState("");
  useEffect(() => {
    const back = () => setReview(location.hash === "#review" && !!draft);
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [draft]);
  const [hotel, setHotel] = useState(params.has("hotel"));
  const [shortDays, setShortDays] = useState(Number(params.get("days")) || 0);
  const options = [[10, 11, 12], [6, 7], [4, 5], [4, 5], [5], []][route];
  const duration = !route
    ? days + " days"
    : options.includes(shortDays)
      ? shortDays + " days"
      : options.length
        ? options[0] + " days"
        : trips[route][2];
  const durationNumbers = duration.match(/\d+/g)?.map(Number) ?? [];
  const [drop, setDrop] = useState("");
  const outside =
    city !== "Haridwar" || (!!drop.trim() && !/^haridwar$/i.test(drop.trim()));
  const estimate =
    !outside && durationNumbers.length
      ? fareRange(car, durationNumbers[0], durationNumbers[1])
      : "";
  return (
    <>
      <div hidden={review}>
        <Panel
          title="Travel at your pace."
          tag="01 / 02 · Fare enquiry"
          art="a5"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              setDraft(
                [
                  "Namaste! Please quote a private taxi for " +
                    trips[route][1] +
                    ".",
                  "Enquiry YT-" + Date.now().toString(36).toUpperCase(),
                  route === 5 ? "Places — " + f.get("places") : "",
                  "Return — " + (f.get("drop") || city),
                  f.get("arrival") ? "Arrival — " + f.get("arrival") : "",
                  "Pickup — " + city + " · " + f.get("point"),
                  "Start — " + (date || "Flexible"),
                  "Duration — " +
                    duration +
                    (outside
                      ? " on circuit. Please confirm extra transfer days and charges."
                      : ""),
                  "Via — " +
                    (params.get("via") === "fare"
                      ? "Fare calculator"
                      : "Trip planner"),
                  "Travellers — " +
                    count +
                    " including " +
                    senior +
                    " senior(s)",
                  "Large bags — " + f.get("bags"),
                  "Preferred vehicle — " + fleet[car].name,
                  estimate ? "Estimated taxi fare — " + estimate : "",
                  hotel
                    ? "Please quote hotels separately. Rooms requested — " +
                      f.get("rooms")
                    : "Taxi only.",
                  f.has("updates")
                    ? "Can you send evening family updates?"
                    : "",
                  f.get("notes"),
                  f.get("name"),
                  f.get("phone"),

                  "Please confirm availability, fixed total including GST, exclusions, driver details, extra-day rate and cancellation terms.",
                ]
                  .filter(Boolean)
                  .join("\n"),
              );
              setCopied("");
              history.pushState(
                { ...history.state, yatraReview: true },
                "",
                "#review",
              );
              setReview(true);
              window.scrollTo(0, 0);
            }}
          >
            <h3>Plan your yatra</h3>
            {!route && <Pace days={days} change={setDays} />}
            {route > 0 && options.length > 0 && (
              <label>
                Trip length
                <select
                  value={options.includes(shortDays) ? shortDays : options[0]}
                  onChange={(e) => setShortDays(+e.target.value)}
                >
                  {options.map((n) => (
                    <option key={n} value={n}>
                      {n} days
                    </option>
                  ))}
                </select>
              </label>
            )}
            {city !== "Haridwar" && (
              <p>
                Allow extra time for transfers to and from Haridwar. Ask for the
                additional days and cost in writing.
              </p>
            )}
            <div className="inputs">
              {route === 5 && (
                <label className="wide">
                  Places to visit
                  <input required name="places" maxLength={130} />
                </label>
              )}
              <label>
                Pickup city
                <select value={city} onChange={(e) => setCity(e.target.value)}>
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Meeting point
                <input
                  name="point"
                  key={city}
                  maxLength={90}
                  defaultValue={
                    (city === (params.get("city") || cities[0]) &&
                      params.get("point")) ||
                    "Decide later"
                  }
                />
              </label>
              <label>
                Route
                <select
                  value={route}
                  onChange={(e) => {
                    setRoute(+e.target.value);
                    setShortDays(0);
                  }}
                >
                  {trips.map(([, t], i) => (
                    <option key={i} value={i}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Start date (blank if flexible)
                <input
                  type="date"
                  min={new Date().toLocaleDateString("sv-SE", {
                    timeZone: "Asia/Kolkata",
                  })}
                  suppressHydrationWarning
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <label>
                Travellers
                <select
                  aria-label="Travellers"
                  value={count}
                  onChange={(e) => {
                    const n = +e.target.value;
                    if (n > fleet[car].max) {
                      const next = fleet.findIndex((f) => f.max >= n);
                      if (
                        !confirm(
                          "For " +
                            n +
                            " travellers, change to " +
                            fleet[next].name +
                            " and update the estimate?",
                        )
                      )
                        return;
                      setCar(next);
                    }
                    setCount(n);
                    setSenior(Math.min(n, senior));
                  }}
                >
                  {Array.from(
                    { length: fleet[fleet.length - 1].max },
                    (_, i) => (
                      <option key={i}>{i + 1}</option>
                    ),
                  )}
                </select>
              </label>
              <label>
                Senior travellers
                <input
                  type="number"
                  min="0"
                  max={count}
                  value={senior}
                  onChange={(e) => setSenior(+e.target.value)}
                />
              </label>
              <label>
                Large bags
                <input
                  type="number"
                  name="bags"
                  min="0"
                  max="50"
                  required
                  defaultValue="2"
                />
              </label>
              <label>
                Vehicle
                <select value={car} onChange={(e) => setCar(+e.target.value)}>
                  {fleet.map((f, i) => (
                    <option key={i} value={i} disabled={count > f.max}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Name (optional)
                <input name="name" autoComplete="name" maxLength={60} />
              </label>
              <label>
                WhatsApp (optional)
                <input
                  name="phone"
                  type="tel"
                  pattern="[+]?[0-9 ]{8,18}"
                  title="Use your country code and phone number"
                  autoComplete="tel"
                  maxLength={20}
                />
              </label>
              <label className="wide">
                Special requests
                <input
                  name="notes"
                  placeholder="Rest stops, boarding help…"
                  maxLength={260}
                />
              </label>
              <label>
                Arrival time (optional)
                <input type="time" name="arrival" />
              </label>
              <label>
                Return drop
                <input
                  placeholder={city}
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  name="drop"
                  maxLength={90}
                />
              </label>
              {hotel && (
                <label>
                  Rooms requested
                  <input
                    required
                    name="rooms"
                    type="number"
                    min="1"
                    max={count}
                    defaultValue="1"
                  />
                </label>
              )}
            </div>
            <label className="updates">
              <input
                type="checkbox"
                checked={hotel}
                onChange={(e) => setHotel(e.target.checked)}
              />
              Request hotel options
            </label>
            <label className="updates">
              <input name="updates" type="checkbox" />
              Ask about family updates
            </label>
            <div className="estimate" aria-live="polite">
              <small>
                {duration}
                {outside ? " on circuit · Transfers quoted separately" : ""} ·
                Whole vehicle
              </small>
              <b>{estimate || "Custom quote for " + fleet[car].name}</b>
              {estimate && <small>{site.note}</small>}
              <small>
                {hotel ? "Taxi + separate hotel quote" : "Taxi only"} ·{" "}
                {site.gst}
              </small>
            </div>
            <small>
              Leave out ID numbers, payment details and medical records. Final
              fare depends on dates and availability. Confirm it in writing
              before paying.
            </small>
            <button className="wa">
              Review WhatsApp enquiry <ArrowRight />
            </button>
          </form>
        </Panel>
      </div>
      {review && (
        <Panel title="Your enquiry is ready." tag="02 / 02 · Review" art="a6">
          <label>
            WhatsApp message
            <textarea
              autoFocus
              rows={13}
              value={draft}
              onChange={(e) => {
                setCopied("");
                setDraft(e.target.value);
              }}
            />
          </label>
          <p>
            {site.whatsapp
              ? "Tap Send in WhatsApp to deliver your enquiry."
              : "Direct chat is not set up yet. Choose a recipient in WhatsApp or copy the message."}{" "}
            Opening WhatsApp shares this draft with WhatsApp. Check the
            recipient {site.contact} (+{site.whatsapp}) before sending. No
            reservation or payment is made here.
          </p>
          {draft.trim() && (
            <a
              className="wa"
              href={
                "https://wa.me/" +
                site.whatsapp +
                "?text=" +
                encodeURIComponent(draft)
              }
              target="_blank"
              rel="noreferrer"
            >
              {site.whatsapp ? "Open WhatsApp" : "Share via WhatsApp"}
            </a>
          )}
          <button
            className="textlink"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft);
                setCopied("Copied");
              } catch {
                document.querySelector("textarea")?.select();
                setCopied("Select and copy the message");
              }
            }}
          >
            {copied || "Copy enquiry"}
          </button>
          <button
            className="textlink"
            onClick={() => {
              if (history.state?.yatraReview) history.back();
              else setReview(false);
              window.scrollTo(0, 0);
            }}
          >
            Edit trip details
          </button>
        </Panel>
      )}
    </>
  );
}
export function Family() {
  const [i, set] = useState(0);
  const [place, id, msg] = [
    ["Barkot", "yam33", "Barkot pahunch gaye. Kal Yamunotri jayenge."],
    ["Gaurikund", "99", "Gaurikund pahunch gaye. Wapas aakar phone karenge."],
    ["Badrinath", "btem3", "Badrinath pahunch gaye. Aaj yahin rukenge."],
  ][i];
  return (
    <section className="shell content cols">
      <div>
        <div className="cap">For families · Evening updates</div>
        <h1>
          “Maa, <i>pahunch gaye?”</i>
        </h1>
        <p>
          You’re at home. They’re in the mountains. With your parents’
          permission, agree on a check-in with the driver.
        </p>
        <div className="meetopts">
          {["Barkot", "Gaurikund", "Badrinath"].map((t, n) => (
            <button key={t} aria-pressed={n === i} onClick={() => set(n)}>
              {t}
            </button>
          ))}
        </div>
        <h3>One contact at home</h3>
        <p>
          Ask for the night halt and tomorrow’s plan. Save a backup number and
          agree when to try again if the signal drops.
        </p>
        <Quote />
      </div>
      <div className="guide">
        <Art id={id} cls="photo" alt={place + " journey"} />
        <Art id="a6" cls="figure" />
        <div className="bubble" aria-live="polite">
          <div className="cap">Sample message · {place}</div>
          <h3>{msg}</h3>
        </div>
      </div>
    </section>
  );
}
export function Checklist() {
  const [items, set] = useState<string[]>([]);
  const [saved, status] = useState("");
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const list = JSON.parse(localStorage.getItem("packing-list") || "null");
        if (Array.isArray(list)) {
          set(list);
          status("Saved on this device");
        }
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);
  function update(next: string[], remember: boolean) {
    set(next);
    try {
      if (remember) localStorage.setItem("packing-list", JSON.stringify(next));
      else localStorage.removeItem("packing-list");
      status(remember ? "Saved on this device" : "");
    } catch {
      status("Storage unavailable. Print a copy instead.");
    }
  }
  return (
    <Panel tag="Before you go" title="Ready for the hills?" art="a8">
      <h3>{items.length} of 5 ready</h3>
      <div className="progress">
        <span style={{ width: items.length * 20 + "%" }} />
      </div>
      {[
        "Register each traveller and save ID copies",
        "Verify the driver and written fare",
        "Pack layers, rain gear and prescribed medicines",
        "Check weather and road notices",
        "Agree on an evening check-in",
      ].map((t) => (
        <label key={t} className="updates">
          <input
            type="checkbox"
            checked={items.includes(t)}
            onChange={(e) =>
              update(
                e.target.checked ? [...items, t] : items.filter((x) => x !== t),
                saved === "Saved on this device",
              )
            }
          />
          {t}
        </label>
      ))}
      <label className="updates">
        <input
          type="checkbox"
          checked={saved === "Saved on this device"}
          onChange={(e) => update(items, e.target.checked)}
        />
        Remember my checklist on this device
      </label>
      <small role="status">{saved}</small>
      <p>
        Save a copy for the road. Call {site.contact} at +{site.phone} if plans
        change. In an emergency in India, call 112.
      </p>
      <button className="textlink" onClick={() => window.print()}>
        Print or save as PDF
      </button>
      <More to="yatra-registration-help">Free registration</More>
      <More to="pickup">Choose a pickup</More>
      <Quote />
    </Panel>
  );
}

export function TripLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const path = usePathname();
  const [query, set] = useState("");
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const sync = () =>
      set(
        main.querySelector<HTMLAnchorElement>('a.wa[href*="/plan/"]')?.search ||
          "",
      );
    const obs = new MutationObserver(sync);
    obs.observe(main, {
      subtree: true,
      attributes: true,
      attributeFilter: ["href"],
      childList: true,
    });
    sync();
    return () => obs.disconnect();
  }, [path]);
  return (
    <Link className={className} href={"/plan/" + query}>
      {children}
    </Link>
  );
}
