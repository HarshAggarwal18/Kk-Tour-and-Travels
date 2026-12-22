const digits = (n?: string) => {
  const d = n?.replace(/[^0-9]/g, "") || "";
  return /^[1-9]\d{7,14}$/.test(d) ? d : "";
};
const whatsapp = digits(process.env.NEXT_PUBLIC_WHATSAPP || "916399167668");
export const site = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  name: process.env.NEXT_PUBLIC_BRAND || "Char Dham Taxi",
  phone: digits(process.env.NEXT_PUBLIC_PHONE || whatsapp),
  whatsapp,
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ""),
  address: process.env.NEXT_PUBLIC_ADDRESS,
  email: process.env.NEXT_PUBLIC_EMAIL,
  gst: "GST to be confirmed in writing",
  peakFactor: null as number | null, // No approved May/June band yet
  analytics: process.env.NEXT_PUBLIC_GA_ID,
};
export const fleet = [
  { name: "Dzire / Etios", max: 3, low: 32000, high: 38000 },
  { name: "Ertiga", max: 5, low: 42000, high: 52000 },
  { name: "Innova Crysta", max: 6, low: 55000, high: 65000 },
  { name: "Tempo Traveller 12", max: 11, low: 78000, high: 95000 },
  { name: "Tempo Traveller 17", max: 16, low: 98000, high: 120000 },
];
export const money = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export function range(i: number, days = 1, factor = 1) {
  return [fleet[i].low, fleet[i].high]
    .map((x) => money((x * factor) / days))
    .join(" – ");
}
export const trips = [
  [
    "char-dham-taxi-haridwar",
    "Char Dham",
    "10–12 days",
    "godies17",
    "Begin at Har Ki Pauri. Spend two nights near Barkot, then follow the Bhagirathi to Gangotri. Leave time for the Kedarnath trek before Badrinath and the drive home.",
  ],
  [
    "do-dham-taxi",
    "Do Dham",
    "5–6 days",
    "99",
    "Travel from Haridwar towards Guptkashi. Allow separate days for the ascent and descent at Kedarnath before crossing to Badrinath. Keep the return train flexible.",
  ],
  [
    "kedarnath-taxi",
    "Kedarnath",
    "3–4 days",
    "gar47",
    "Plan a night near Guptkashi. Take a local jeep from Sonprayag to Gaurikund for the trail. Confirm where the driver will wait and how you will reconnect after descending.",
  ],
  [
    "badrinath-taxi",
    "Badrinath",
    "3–4 days",
    "btem3",
    "Break the drive at Pipalkoti or Joshimath. Leave time for the walk from parking to the painted Singhdwar. Check local access before adding Mana.",
  ],
  [
    "gangotri-yamunotri-taxi",
    "Gangotri–Yamunotri",
    "4–5 days",
    "yam2",
    "Start with the Yamuna valley and the walk above Janki Chatti. Continue via Uttarkashi to Gangotri by road. Arrange a clear pickup time after each darshan.",
  ],
  [
    "custom-trip",
    "Custom Uttarakhand",
    "Flexible",
    "devp0",
    "Share your overnight stops, hotels and arrival times. Ask for daylight driving legs and a written total for the route.",
  ],
];
export const chapters = [
  "haridwar",
  "yamunotri",
  "gangotri",
  "kedarnath",
  "badrinath",
  "return-to-haridwar",
];
export const itinerary = [
  [
    "Haridwar → Barkot",
    "210 km · 7–8 h",
    "Meet at the station or hotel. Arrive the previous evening if your train is late.",
  ],
  [
    "Barkot → Janki Chatti → Barkot",
    "90 km · 4–5 h",
    "Yamunotri has a separate uphill trail. Check support options and meeting points.",
  ],
  ["Barkot → Uttarkashi", "100 km · 4–5 h", "Keep the evening free for rest."],
  [
    "Uttarkashi → Gangotri → Uttarkashi",
    "200 km · 7–8 h",
    "Allow time to walk from parking. Consider a halt near Harsil if delayed.",
  ],
  [
    "Uttarkashi → Guptkashi",
    "220 km · 8–10 h",
    "A long road section. Split it with a night en route if it exceeds legal driving hours.",
  ],
  [
    "Guptkashi → Sonprayag → Kedarnath",
    "30 km · 1–2 h + transfer and trek",
    "Book the high-altitude stay separately. Confirm fitness and access before climbing.",
  ],
  [
    "Kedarnath → Guptkashi",
    "30 km · 1–2 h after descent",
    "Agree on a backup call time if the signal drops.",
  ],
  [
    "Guptkashi → Badrinath",
    "190 km · 7–8 h",
    "Check road conditions before leaving. Allow for an earlier overnight stop.",
  ],
  [
    "Badrinath → Pipalkoti",
    "80 km · 3–4 h",
    "Darshan first. Add Mana only if conditions allow.",
  ],
  [
    "Pipalkoti → Haridwar",
    "235 km · 7–9 h",
    "Travel via Devprayag and Rishikesh. Avoid tight train connections.",
  ],
];
export const faq = [
  [
    "Is registration free?",
    "Yes. Each pilgrim must register through Tourist Care Uttarakhand. Never pay an agent for registration.",
  ],
  [
    "Can our taxi go to Kedarnath temple?",
    "No. Plan a local transfer from Sonprayag to Gaurikund and then a trek. Check the current traffic arrangements.",
  ],
  [
    "Can I reserve helicopter seats here?",
    "Only book through IRCTC HeliYatra via the official Tourist Care portal. Beware of unofficial agents. Tickets are separate and availability is never guaranteed.",
  ],
  [
    "What if a road closes?",
    "Follow local advice. Agree in writing on backup halts, extra-day charges and cancellation terms before paying.",
  ],
  [
    "How do I confirm a fare?",
    "Share your plan on WhatsApp. Ask for a written total, tax treatment and what is included. Sending an enquiry does not reserve a taxi.",
  ],
];
