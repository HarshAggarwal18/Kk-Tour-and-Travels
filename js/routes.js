// Road kilometres are planning estimates. Treks are excluded. Reuse these legs
// in the printed plan, film, map and quotation rather than copying a calendar.
const legs = {
  barkot: [
    "Haridwar → Barkot",
    210,
    "7–8 h",
    "Agree a station or hotel pickup. Pause near Mussoorie and spend the night in Barkot.",
  ],
  yam: [
    "Barkot → Janki Chatti → Barkot",
    90,
    "4–5 h + trail",
    "From Janki Chatti allow about 6 km uphill each way to Yamunotri. Confirm pony or palki charges and the return meeting point.",
  ],
  uk: [
    "Barkot → Uttarkashi",
    100,
    "4–5 h",
    "Cross into the Bhagirathi valley. Rest in Uttarkashi before the early start.",
  ],
  gan: [
    "Uttarkashi → Gangotri → Uttarkashi",
    200,
    "7–8 h + walk",
    "Walk from the permitted drop. Return to Uttarkashi via Harsil. Stop earlier if daylight runs short.",
  ],
  gup: [
    "Uttarkashi → Guptkashi",
    220,
    "long travel day",
    "Confirm breaks and driver hours before departure. Plan an earlier halt near Srinagar if needed and allow an extra day.",
  ],
  first: [
    "Haridwar → Guptkashi",
    230,
    "about 8 h",
    "Travel via Devprayag. Confirm the last permitted drop and next morning’s transfer. Allow a halt at Rudraprayag if delayed.",
  ],
  up: [
    "Guptkashi → Sonprayag → Kedarnath",
    30,
    "1–2 h + jeep and trek",
    "Change at Sonprayag for a local jeep to Gaurikund. Allow about 16 km uphill. Arrange a stay near the shrine separately.",
  ],
  down: [
    "Kedarnath → Guptkashi",
    30,
    "trek + jeep + 1–2 h",
    "Descend to Gaurikund and take a local jeep. Meet your driver at the agreed pickup near Sonprayag. Rest in Guptkashi.",
  ],
  bad: [
    "Guptkashi → Badrinath",
    190,
    "7–8 h",
    "Cross to the Alaknanda valley. Stay near Badrinath or halt earlier at Joshimath if delayed.",
  ],
  pip: [
    "Badrinath → Pipalkoti",
    80,
    "3–4 h + walk",
    "Walk from parking for darshan. Add Mana only if permitted and quoted. Spend the night in Pipalkoti.",
  ],
  home: [
    "Pipalkoti → Haridwar",
    235,
    "full travel day",
    "Return via Devprayag. Agree a backup halt at Srinagar and keep your train flexible.",
  ],
  back: [
    "Guptkashi → Haridwar",
    230,
    "about 8 h",
    "Confirm the station drop and leave room for delays near Rishikesh.",
  ],
  josh: [
    "Haridwar → Joshimath",
    275,
    "full travel day",
    "Confirm the driver plan first. Allow a break at Rudraprayag and an earlier night there if needed.",
  ],
  last: [
    "Joshimath → Badrinath",
    45,
    "2 h + walk",
    "Walk from the permitted drop. Confirm your overnight stay and check access before adding Mana.",
  ],
  west: [
    "Uttarkashi → Haridwar",
    170,
    "full travel day",
    "Confirm return timing and an alternate halt if weather slows the drive.",
  ],
  rest: [
    "Rest in Guptkashi",
    0,
    "rest day",
    "No onward drive after the descent. Review road conditions and the next morning’s departure.",
  ],
  spare: [
    "Haridwar reserve day",
    0,
    "buffer day",
    "Hold this day for disruption or a relaxed departure. Confirm the local drop in writing.",
  ],
};
export const keys = ["char", "do", "ked", "bad", "west", "custom"];
export const routes = {
  char: [
    "barkot",
    "yam",
    "uk",
    "gan",
    "gup",
    "up",
    "down",
    "bad",
    "pip",
    "home",
  ],
  do: ["first", "up", "down", "bad", "pip", "home"],
  ked: ["first", "up", "down", "back"],
  bad: ["josh", "last", "pip", "home"],
  west: ["barkot", "yam", "uk", "gan", "west"],
  custom: [],
};
export const limits =
  "Times are approximate. Keep hill travel between 5 am and 7 pm and steering duty within eight hours per driver per day. Confirm breaks and earlier halts with dispatch. Delays may require an extra night.";
export function plan(key, days = 0) {
  const list = [...routes[key]];
  if (
    days > list.length &&
    list.includes("down") &&
    (key !== "char" || days === 12)
  )
    list.splice(list.indexOf("down") + 1, 0, "rest");
  if (days > list.length) list.push("spare");
  return list.map((id, i) => {
    const [title, km, time, note] = legs[id];
    return { id, title, km, time, note, day: i + 1 };
  });
}
