import { chapters, trips } from "./site";
export const information: Record<string, string[]> = {
  "char-dham-taxi-delhi": [
    "Char Dham from Delhi",
    "a4",
    "Meet at the airport, station or hotel. Include the terminal and flight or train time in the request.",
    "Leave a separate travel day to Haridwar before the mountain circuit. Ask for Delhi return mileage, state taxes and any driver halt in writing.",
  ],
  "tempo-traveller-char-dham": [
    "Travelling together",
    "a7",
    "For 8–11 people consider the 12-seat Traveller. For 13–16 consider the 17-seat option.",
    "Confirm luggage volume, step height, aisle space and seat layout. Ask for actual vehicle photos before booking.",
  ],
  "taxi-hotel-packages": [
    "Plan the overnight stops",
    "a9",
    "Need rooms along the way? Ask for a separate stay estimate with exact hotel names and locations.",
    "Share room counts and meal needs. Confirm stairs, lift access, hot water, parking distance, cancellations and the nights affected by road delays.",
  ],
  "drivers-safety": [
    "Meet your hill driver",
    "a3",
    "Before pickup, request a real driver photo, name, phone, language, licence and hill experience. Match the registration to a current vehicle photo.",
    "Check insurance, fitness, Green Card and applicable trip card. Ask about replacement approval and emergency contacts. Plan daylight travel, observe night restrictions and split long drives. AC may be reduced on climbs.",
  ],
  about: [
    "Our corner of Uttarakhand",
    "a1",
    "Char Dham Taxi helps families compare a private taxi journey through Uttarakhand, from pickup to the return home.",
    "Golu is an illustrated guide. The photographs show the destinations. Ask for current vehicle and driver details before deciding.",
  ],
  reviews: [
    "Before you trust a review",
    "a5",
    "No verified customer reviews are published here yet. Start with details you can check yourself.",
    "Match the office and business name to the payment recipient. Ask for a sample voucher showing the operator, vehicle, dates, pickup, total, advance, balance and refund terms.",
  ],
  "yatra-registration-help": [
    "Free yatra registration",
    "a5",
    "Registration is mandatory and free for each traveller. Carry the required ID and an offline copy of your registration.",
    "Use the official portal below for current dates and the IRCTC HeliYatra link. Avoid paid registration offers and unofficial helicopter agents.",
  ],
  "privacy-policy": [
    "Your trip details",
    "a6",
    "The planner builds your message in this browser. It does not save a lead on our server. Do not enter ID documents, payment details or health records.",
    "Opening WhatsApp transfers the draft to WhatsApp. Sending shares it with the chosen recipient. WhatsApp and the hosting provider have their own privacy practices.",
  ],
  "terms-cancellation-refund": [
    "Before paying an advance",
    "a10",
    "This website provides estimates. An enquiry does not confirm availability. Obtain the full itinerary, inclusions, GST, advance and balance dates in writing.",
    "Confirm cancellation cutoffs, deductions, refund timing and extra-day rates with the operator. Weather, road closures and official restrictions may change the route. Check separate terms for hotels and trek services.",
  ],
  contact: [
    "Talk about your trip",
    "a6",
    "Start with your arrival date and group size. Share your intended pickup, bags and any assistance you need.",
    "Review the details and request a written quote. Do not send an advance until you have checked the operator and terms.",
  ],
};
export const pages: Record<string, string> = {
  ...Object.fromEntries(Object.entries(information).map(([s, [t]]) => [s, t])),
  ...Object.fromEntries(trips.map(([s, t]) => [s, t + " taxi from Haridwar"])),
  ...Object.fromEntries(
    chapters.map((s) => [s, s.replaceAll("-", " ") + " journey"]),
  ),
  "senior-citizen-char-dham": "Senior Char Dham itinerary",
  "vehicles-fares": "Private taxi fares",
  "before-you-go": "Travel checklist",
  "family-updates": "Family updates",
  faq: "Yatra questions",
  pickup: "Haridwar pickup",
  plan: "Request a taxi fare",
  sources: "Photo credits and travel guides",
};
