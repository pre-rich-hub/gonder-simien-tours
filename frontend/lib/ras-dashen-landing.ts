import type { AppLocale } from "@/i18n/routing";
import type { Feature } from "@/components/Editorial";
import { journeyPackagePath } from "@/lib/journey-packages";
import { de } from "@/lib/ras-dashen-landing.de";
import { es } from "@/lib/ras-dashen-landing.es";
import { fr } from "@/lib/ras-dashen-landing.fr";

/**
 * Dedicated Ras Dashen landing page content (/simien-mountains/ras-dashen).
 * English lives here; German, Spanish and French live in ras-dashen-landing.{de,es,fr}.ts
 * and must keep the same shape (enforced by the RasDashenLanding type).
 */

/** Real expedition photos. Leave a slot empty to render that section without a photo. */
export const rasDashenPhotos: {
  hero?: { src: string; alt: string };
  team?: { src: string; alt: string; caption?: string };
  summitDay?: { src: string; alt: string; caption?: string };
  certificate?: { src: string; alt: string; caption?: string };
} = {
  hero: {
    src: "https://res.cloudinary.com/xsrr0wfh/image/upload/v1796967131/01-summit-banner.jpg",
    alt: "Trekkers gathered on a rocky ridge beneath a clear blue sky",
  },
  team: {
    src: "https://res.cloudinary.com/xsrr0wfh/image/upload/v1796967139/02-crew-section.jpg",
    alt: "The trekking group standing together in a mountain clearing",
  },
  summitDay: {
    src: "https://res.cloudinary.com/xsrr0wfh/image/upload/v1796967133/03-trek-section.jpg",
    alt: "A trekker raises their arms above a mountain valley",
  },
};

/** Turn on once Tevan confirms certificates are being issued to every trekker. */
export const RAS_DASHEN_CERTIFICATES_LIVE = false;

export type RasDashenLanding = {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  facts: { label: string; value: string }[];
  nav: { href: string; label: string }[];
  about: { tag: string; title: string; accent: string; paragraphs: string[] };
  why: { tag: string; title: string; accent: string; items: Feature[] };
  team: { tag: string; title: string; accent: string; paragraphs: string[]; roles: string[]; closing: string };
  route: { tag: string; title: string; accent: string; paragraphs: string[]; note: string };
  options: { tag: string; title: string; accent: string; items: Feature[]; note: string };
  difficulty: { tag: string; title: string; accent: string; paragraphs: string[]; suitedTitle: string; suited: string[]; beginners: string };
  seasons: { tag: string; title: string; accent: string; items: Feature[]; note: string };
  preparation: { tag: string; title: string; accent: string; training: string[]; packingTitle: string; packing: string[]; altitude: string[] };
  responsible: { tag: string; title: string; accent: string; items: string[] };
  certificate: { tag: string; title: string; accent: string; paragraphs: string[]; contents: string[] };
  faqTag: string;
  faqTitle: string;
  faqAccent: string;
  faq: { q: string; a: string }[];
  callEyebrow: string;
  callTitle: string;
  callLabel: string;
};

const en: RasDashenLanding = {
  seoTitle: "Ras Dashen Trek: Climb Ethiopia’s Highest Mountain",
  seoDescription:
    "Trek to Ras Dashen (Ras Dejen, about 4,550 m), Ethiopia’s highest mountain, with a Gondar-based local team. Guided, supported camping treks of 5–10 days through the Simien Mountains.",
  eyebrow: "Simien Mountains National Park · Northern Ethiopia",
  title: "Ras Dashen Trek —",
  accent: "the roof of Ethiopia.",
  lead:
    "At about 4,550 metres, Ras Dashen (also Ras Dejen) is Ethiopia’s highest mountain. Walk there from Gondar with a local guide, scout, cook and mule team — through escarpments, remote valleys and highland villages to the summit and safely back.",
  facts: [
    { label: "Summit", value: "About 4,550 m" },
    { label: "Starts from", value: "Gondar" },
    { label: "Duration", value: "5–10 days" },
    { label: "Difficulty", value: "Challenging" },
    { label: "Style", value: "Guided, supported camping" },
    { label: "Usual season", value: "October–February" },
  ],
  nav: [
    { href: "#about", label: "The mountain" },
    { href: "#team", label: "Your team" },
    { href: "#route", label: "Route & summit day" },
    { href: "#options", label: "Trek options" },
    { href: "#difficulty", label: "Difficulty" },
    { href: "#preparation", label: "Preparation" },
    { href: "#faq", label: "FAQ" },
  ],
  about: {
    tag: "Ethiopia’s highest mountain",
    title: "More than a summit.",
    accent: "A whole mountain journey.",
    paragraphs: [
      "Ras Dashen rises from the eastern side of the Simien massif, the high point of the Ethiopian Highlands. Reaching it takes you well beyond the familiar viewpoints of the national park, into the remote heart of the range.",
      "Along the way you cross huge escarpments, high plateaus and deep valleys, pass through land farmed by highland communities for centuries, and may see gelada grazing on the slopes or Walia ibex on the cliffs near Chenek. Wildlife is always an encounter, never a promise.",
      "The summit is the objective, but the character of the trek is in the days around it: walking, resting, sharing meals in camp and travelling with people who know these mountains well.",
    ],
  },
  why: {
    tag: "Why trek with us",
    title: "Organized from Gondar,",
    accent: "from first briefing to safe return.",
    items: [
      { tag: "Local", title: "Based in the gateway city", body: "Our team works from Gondar, the starting point for the Simien Mountains. We plan the route, brief you before departure and coordinate everyone on the mountain." },
      { tag: "Team", title: "A dedicated mountain crew", body: "Guide, park scout, cook and mule handlers travel with you, according to the confirmed itinerary — so you can focus on walking." },
      { tag: "Logistics", title: "Everything arranged", body: "Transport, park arrangements, camping equipment, meals and mule support are organized and confirmed in your written proposal." },
      { tag: "Your pace", title: "Private or small group", body: "Travelling alone, as a couple or with friends, we discuss an arrangement and a route length that suit your experience and time." },
      { tag: "Honest", title: "Safety before the summit", body: "Guides set the pace, watch the group and make turnaround decisions on weather and condition. We never promise a summit we cannot safely deliver." },
      { tag: "Community", title: "Benefits that stay local", body: "Guides, scouts, cooks, mule handlers, drivers and suppliers come from the region, so the trek supports the people who make it possible." },
    ],
  },
  team: {
    tag: "The people behind your expedition",
    title: "Every summit",
    accent: "has a team behind it.",
    paragraphs: [
      "A summit photo shows the trekkers celebrating. Behind it are the people who made the day possible: the cook preparing a hot meal after a long stage, the mule handlers moving camp, the scout walking with the group through the park and the guide managing the route.",
      "They are not just logistics. They are part of the journey, and we work to involve and fairly pay the people who give their skills and time to it.",
    ],
    roles: [
      "Professional local trekking guides",
      "Authorized national park scouts",
      "Local cooks and camp staff",
      "Mule handlers and local transport providers",
      "Food and provisions bought from local suppliers whenever practical",
    ],
    closing: "You come to discover the mountains. Along the way, you become part of a local story.",
  },
  route: {
    tag: "From Gondar to the summit",
    title: "How the trek",
    accent: "unfolds.",
    paragraphs: [
      "The journey starts in Gondar and drives north to Debark, the gateway to Simien Mountains National Park. The first walking days follow the famous escarpment past Sankaber and Geech, with wide views and gelada on the grasslands.",
      "From Chenek the trail climbs to Bwahit Pass, around 4,200 metres, then drops into the Meseha Valley and climbs again to Ambiko (about 3,200 m), the traditional base camp for the summit.",
      "Summit day begins before sunrise. With headlamps lighting the trail, the group climbs steadily through rugged, thin-air terrain. The final section is the hardest part of the trek; your guide sets the pace and checks how everyone is coping. After time at the top, weather permitting, you descend carefully to Ambiko.",
      "The way back depends on the itinerary: shorter treks return through the Simien corridor, while the ten-day expedition continues east through Sona, Mekarebya and Mulit to Adi Arkay before driving back to Gondar.",
    ],
    note: "Summit success depends on weather, trail conditions, health and safety decisions, and cannot be guaranteed.",
  },
  options: {
    tag: "Trek options",
    title: "Choose the journey",
    accent: "that suits your time.",
    items: [
      { tag: "5–6 days", title: "Ras Dashen Challenge", body: "Summit-focused: the classic corridor into Chenek, then Bwahit Pass and Ambiko for the summit attempt. Choose the 6-day version for the return to Gondar via Chenek. Best for fit, experienced trekkers short on time.", href: journeyPackagePath("ras-dashen-challenge"), linkLabel: "View the Challenge" },
      { tag: "7 days", title: "Ras Dashen Expedition", body: "A calmer summit trek with an extra day for acclimatization, recovery and weather flexibility. Best for travelers who do not want to rush the Ambiko approach.", href: journeyPackagePath("ras-dashen-expedition"), linkLabel: "View the 7-day expedition" },
      { tag: "8 days", title: "Simien & Ras Dashen", body: "Time for the Simien highlights — Jinbar Falls, Imet Gogo, Chenek and Bwahit — before committing to the summit. See the Simien properly, then climb.", href: journeyPackagePath("simien-ras-dashen-8-day"), linkLabel: "View the 8-day trek" },
      { tag: "10 days", title: "Simien Mountains & Ras Dashen Expedition", body: "The full crossing: classic corridor, summit, then the quiet eastern valleys to Adi Arkay. For trekkers who want the remote side of the range beyond the summit.", href: journeyPackagePath("10-day-simien-ras-dashen"), linkLabel: "View the 10-day expedition" },
    ],
    note: "Each trek page lists what is included. Final camps, transfers and inclusions are confirmed in your written proposal.",
  },
  difficulty: {
    tag: "Difficulty",
    title: "How hard is",
    accent: "Ras Dashen?",
    paragraphs: [
      "Ras Dashen is a challenging high-altitude trek, not a sightseeing walk. The difficulty comes from altitude (thinner air above 4,000 m), long walking days, steep climbs and descents around Bwahit Pass, the Meseha Valley and the summit, cold nights at the higher camps, and mountain weather that can change quickly.",
    ],
    suitedTitle: "It suits travelers who:",
    suited: [
      "Have done multi-day hikes or treks before",
      "Have good general fitness and can walk for several hours on consecutive days",
      "Are comfortable on steep, uneven trails",
      "Understand the effects of altitude and will follow the guide’s safety decisions",
    ],
    beginners:
      "No mountaineering experience is needed for the standard trekking route, but we do not recommend Ras Dashen as a first casual hike. Tell us about your experience and we may suggest a longer itinerary, more acclimatization or a different Simien trek.",
  },
  seasons: {
    tag: "Best time to go",
    title: "When to trek",
    accent: "Ras Dashen.",
    items: [
      { tag: "Oct – Nov", title: "Green and clearing", body: "The landscape is still green after the rains and trail conditions improve through these months." },
      { tag: "Dec – Jan", title: "Clear and cold", body: "A popular period with many clear mountain days. Nights at the high camps can be very cold." },
      { tag: "February", title: "Often dry", body: "Usually still a good trekking month, depending on rainfall and temperature that year." },
      { tag: "Mar – Sep", title: "More variable", body: "Weather becomes less predictable and the main rains (June–August) bring muddy trails that can affect access and summit plans." },
    ],
    note: "We always check current weather and park conditions for your dates before confirming.",
  },
  preparation: {
    tag: "Preparation",
    title: "Preparing for",
    accent: "the summit.",
    training: [
      "Regular walking and hiking, ideally on hills",
      "Uphill and downhill training for your legs and knees",
      "Cardiovascular exercise and leg strength",
      "Practice walks with a loaded daypack",
    ],
    packingTitle: "What to bring",
    packing: [
      "Comfortable, broken-in hiking boots",
      "Thermal base layers and a fleece or insulated jacket",
      "Waterproof outer jacket and trekking trousers",
      "Warm hat, gloves, sun hat, sunglasses and sunscreen",
      "Headlamp with spare batteries — summit day starts in the dark",
      "Water bottle, small daypack, personal medication and toiletries",
      "A sleeping bag for cold mountain nights, unless supplied or hired through us",
    ],
    altitude: [
      "Tell us about any relevant health conditions before departure, and seek personal advice from a qualified travel-health professional before a high-altitude trek.",
      "On the trail, walk slowly, drink well and tell your guide how you feel. Serious altitude symptoms mean descending or getting medical help straight away.",
      "The summit is never more important than your safety.",
    ],
  },
  responsible: {
    tag: "Responsible trekking",
    title: "Respect for",
    accent: "the Simien Mountains.",
    items: [
      "Watch wildlife from a distance without disturbing it",
      "Carry out litter and keep waste to a minimum",
      "Respect local customs, homes and privacy — ask before taking photos of people",
      "Stay on designated routes and follow park regulations",
      "Work with local guides, crews and suppliers",
    ],
  },
  certificate: {
    tag: "Your achievement",
    title: "A certificate",
    accent: "to remember the mountain.",
    paragraphs: [
      "Every trekker who completes a Ras Dashen journey with us receives a personalized Ras Dashen Trek Achievement Certificate from Gonder Simien Tours and Simien Ethio Tours.",
      "Guests who reach the summit have their summit recognized. If weather, health or safety decisions stop a summit attempt, the certificate honors the completed trek — never a summit that was not reached. It is a personal recognition from our team, not an official mountaineering qualification.",
    ],
    contents: [
      "Your full name",
      "Ras Dashen (Ras Dejen), Ethiopia",
      "Summit or completed trek",
      "Date of your journey",
      "Company signature",
    ],
  },
  faqTag: "Questions",
  faqTitle: "Ras Dashen",
  faqAccent: "FAQ.",
  faq: [
    { q: "What is Ras Dashen?", a: "Ras Dashen, also called Ras Dejen, is Ethiopia’s highest mountain, in the Simien Mountains of northern Ethiopia." },
    { q: "How high is Ras Dashen?", a: "It is commonly listed at about 4,550 metres above sea level; published figures vary slightly depending on the measurement." },
    { q: "How many days do I need to trek Ras Dashen?", a: "Plan on about 5 to 10 days from Gondar. The 5–6 day Challenge is the shortest option; 7–10 days allow more acclimatization and time in the Simien, and the 10-day expedition continues through the remote eastern valleys." },
    { q: "Where does the trek start?", a: "Our treks start in Gondar, with a road transfer north to Debark and into Simien Mountains National Park." },
    { q: "Is Ras Dashen difficult?", a: "Yes. It is a challenging high-altitude trek with long walking days, steep climbs and descents, uneven trails and cold nights. Previous multi-day hiking experience is strongly recommended." },
    { q: "Can solo travelers trek Ras Dashen?", a: "Yes. Solo travelers can book a private trek or ask whether a small group is forming for their dates." },
    { q: "Will I have a guide and a scout?", a: "Yes. Treks include a professional guide and the park scout required by current national park regulations, along with a cook and mule support as set out in your itinerary." },
    { q: "Is camping necessary?", a: "Yes. The multi-day summit routes are camping treks. Tents, mattresses, meals and cooking are arranged by our team; check your proposal for sleeping bag arrangements." },
    { q: "Will I see gelada and Walia ibex?", a: "Gelada are seen often in the Simien, and Chenek is known Walia ibex habitat, but wildlife sightings depend on natural conditions and can never be guaranteed." },
    { q: "What happens if the weather stops the summit attempt?", a: "Guides decide based on safety. If weather, trail or group condition makes the ascent unsafe, the attempt may be postponed, shortened or cancelled. Longer itineraries leave more room for a second chance." },
    { q: "What is the best time to trek Ras Dashen?", a: "October to February is generally preferred. We check current weather and park conditions for your dates." },
    { q: "How do I book?", a: "Send us your travel dates, group size and trekking experience through the planner or WhatsApp. Tevan replies with a suggested route and a personalized quote; nothing is booked until you accept a written proposal." },
  ],
  callEyebrow: "Plan with a local team",
  callTitle: "Your journey. Your summit. Your story.",
  callLabel: "Plan your Ras Dashen trek",
};

const rasDashenLanding: Record<AppLocale, RasDashenLanding> = { en, de, es, fr };

export function getRasDashenLanding(locale: AppLocale): RasDashenLanding | null {
  return rasDashenLanding[locale] ?? null;
}
