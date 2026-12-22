import { plan } from "../public/js/routes";
import business from "./business.json";
const digits = (n?: string) => {
  const d = n?.replace(/[^0-9]/g, "") || "";
  return /^[1-9]\d{7,14}$/.test(d) ? d : "";
};
const whatsapp = digits(process.env.NEXT_PUBLIC_WHATSAPP || business.whatsapp);
export const site = {
  ...business,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  name: process.env.NEXT_PUBLIC_BRAND || business.name,
  phone: digits(process.env.NEXT_PUBLIC_PHONE || business.phone),
  whatsapp,
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ""),
  address: process.env.NEXT_PUBLIC_ADDRESS || business.address,
  email: process.env.NEXT_PUBLIC_EMAIL || business.email,

  analytics: process.env.NEXT_PUBLIC_GA_ID,
};
export const fleet = business.fleet;
export function fareRange(car: number, days: number, lastDay = days) {
  if (!site.showPrices || !fleet[car]) return "";
  const f = fleet[car];
  return (
    "₹" +
    (f.low * days).toLocaleString("en-IN") +
    " – ₹" +
    (f.high * lastDay).toLocaleString("en-IN")
  );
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
    "6–7 days",
    "99",
    "Travel from Haridwar towards Guptkashi. Allow separate days for the ascent and descent at Kedarnath before crossing to Badrinath. Keep the return train flexible.",
  ],
  [
    "kedarnath-taxi",
    "Kedarnath",
    "4–5 days",
    "gar47",
    "Plan a night near Guptkashi. Take a local jeep from Sonprayag to Gaurikund for the trail. Confirm where the driver will wait and how you will reconnect after descending.",
  ],
  [
    "badrinath-taxi",
    "Badrinath",
    "4–5 days",
    "btem3",
    "Break the drive at Pipalkoti or Joshimath. Leave time for the walk from parking to the painted Singhdwar. Check local access before adding Mana.",
  ],
  [
    "gangotri-yamunotri-taxi",
    "Gangotri–Yamunotri",
    "5 days",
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
export const itinerary = plan("char").map((r) => [
  r.title,
  r.km + " km · " + r.time,
  r.note,
]);
export const faq = [
  [
    "What does the estimate cover?",
    site.note + " " + site.includes + " " + site.excludes + " " + site.gst,
  ],
  ["How do I confirm or cancel?", site.payment + " " + site.cancellation],
  [
    "Can my parents take a slower trip?",
    "The 12-day circuit adds a rest in Guptkashi and a return buffer. Consult a doctor about high altitude before travelling. Request boarding and luggage details.",
  ],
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
