import halden from "@/assets/work/halden.jpg";
import oru from "@/assets/work/oru.jpg";
import verre from "@/assets/work/verre.jpg";
import northfold from "@/assets/work/northfold.jpg";
import kilo from "@/assets/work/kilo.jpg";
import tally from "@/assets/work/tally.jpg";
import halden2 from "@/assets/work/halden-2.jpg";
import halden3 from "@/assets/work/halden-3.jpg";
import oru2 from "@/assets/work/oru-2.jpg";
import oru3 from "@/assets/work/oru-3.jpg";
import verre2 from "@/assets/work/verre-2.jpg";
import verre3 from "@/assets/work/verre-3.jpg";
import northfold2 from "@/assets/work/northfold-2.jpg";
import northfold3 from "@/assets/work/northfold-3.jpg";
import kilo2 from "@/assets/work/kilo-2.jpg";
import kilo3 from "@/assets/work/kilo-3.jpg";
import tally2 from "@/assets/work/tally-2.jpg";
import tally3 from "@/assets/work/tally-3.jpg";

export const studio = {
  name: "Studio G",
  email: "hi@studio.g",
  city: "Prishtina",
  country: "Kosova",
  timeZone: "Europe/Belgrade",
} as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  body: string;
  items: readonly string[];
};

export const services: readonly Service[] = [
  {
    slug: "brand-identity",
    title: "Brand identity",
    short: "Logo, type, colour and a visual system that holds together everywhere.",
    body: "We find the idea a brand can own, then build the mark, typography, colour and rules around it, so every touchpoint looks like it came from the same place.",
    items: ["Strategy & naming", "Logo & wordmark", "Type & colour system", "Brand guidelines"],
  },
  {
    slug: "web-design",
    title: "Web design",
    short: "UI/UX for websites that are clear to use and hard to forget.",
    body: "Structure first, then surface. We map what the site has to do, design every screen and state, and prototype the key moments before a line of code is written.",
    items: ["Site structure & UX", "Interface design", "Design systems", "Interactive prototypes"],
  },
  {
    slug: "development",
    title: "Development",
    short: "Fast, maintainable builds your team can run without us.",
    body: "We build what we design. Clean, responsive front ends with a content system your team can edit, wired to the tools you already use.",
    items: ["Custom front-end builds", "Content management", "Integrations & forms", "Performance & accessibility"],
  },
  {
    slug: "motion-3d",
    title: "Motion & 3D",
    short: "Interaction, WebGL and animated brand assets — like the G on this site.",
    body: "Movement gives a brand a voice. We design scroll and hover interactions, real-time 3D scenes, product renders and animated logos that feel considered, not decorative.",
    items: ["Interaction & scroll motion", "Real-time 3D for the web", "Product & brand renders", "Animated logos & assets"],
  },
  {
    slug: "ai-for-websites",
    title: "AI for websites",
    short: "Assistants, search and automation built into the site itself.",
    body: "AI that does a job: an assistant that answers from your own content, search that understands plain questions, and enquiries that are sorted before they reach your inbox.",
    items: ["On-site AI assistants", "Natural-language search", "Automated enquiry handling", "AI-assisted content"],
  },
  {
    slug: "search-visibility",
    title: "Search & AI visibility",
    short: "Found on Google, and cited by AI assistants.",
    body: "Clean semantics, structured data and content written to be understood, so search engines and AI assistants can find your site, read it and recommend it.",
    items: ["Technical SEO", "Structured data", "AI answer optimisation", "Analytics setup"],
  },
];

/** One item of a project's showcase. With `video` set, `image` is the still shown before it plays. */
export type Shot = { image: string; caption: string; video?: string };

export type Project = {
  slug: string;
  name: string;
  sector: string;
  line: string;
  scope: readonly string[];
  image: string;
  year: string;
  /** What the client needed. */
  brief: string;
  /** What the studio made. */
  approach: string;
  /** Address of the finished site; the project page shows a button when it is set. */
  url?: string;
  /** The showcase: pictures and videos shown in the 3D deck on the project page, cover first. */
  shots: readonly Shot[];
};

/** Sample concept projects — replace with real client work. */
export const projects: readonly Project[] = [
  {
    slug: "halden",
    name: "Halden",
    sector: "Electric motorcycles",
    line: "A launch site for an electric motorcycle, built around a real-time 3D model you can ride through.",
    scope: ["Brand identity", "Web design", "Motion & 3D"],
    image: halden,
    year: "2026",
    brief: "Halden needed to launch its first motorcycle to people who would never see it in a showroom. The site had to do the job of a test ride.",
    approach: "We built the launch around a real-time 3D model: you circle the bike, open it up and ride it through the page as you scroll. The identity borrows the single line of light that runs along its body.",
    shots: [
      { image: halden, caption: "The bike, lit by its own line of light" },
      { image: halden2, caption: "Details you can zoom into in 3D" },
      { image: halden3, caption: "The launch site, built around the model" },
    ],
  },
  {
    slug: "oru-sound",
    name: "Oru Sound",
    sector: "Spatial audio studio",
    line: "A portfolio where every project is heard before it is seen, with visuals that react to the sound.",
    scope: ["Web design", "Development", "Motion & 3D"],
    image: oru,
    year: "2026",
    brief: "A spatial audio studio whose work cannot be shown in a picture. They wanted a portfolio people listen to.",
    approach: "Every project opens with sound. The visuals are generated from the audio itself, so no two visits look the same, and the whole site stays quiet until you ask it to play.",
    shots: [
      { image: oru, caption: "Sound first, picture second" },
      { image: oru2, caption: "Visuals drawn live from the audio" },
      { image: oru3, caption: "The room the work is made in" },
    ],
  },
  {
    slug: "maison-verre",
    name: "Maison Verre",
    sector: "Fragrance house",
    line: "An identity and online shop for a niche perfumer, set in smoked glass and slow light.",
    scope: ["Brand identity", "Web design", "Development"],
    image: verre,
    year: "2025",
    brief: "A niche perfumer moving from market stalls to selling online, without losing the feeling of the bottle in your hand.",
    approach: "An identity set in smoked glass and slow light, carried from the label to the box to a shop where each scent has its own mood and motion.",
    shots: [
      { image: verre, caption: "The identity, set in smoked glass" },
      { image: verre2, caption: "Each scent photographed in its own light" },
      { image: verre3, caption: "Packaging that matches the shop" },
    ],
  },
  {
    slug: "northfold",
    name: "Northfold",
    sector: "Architecture practice",
    line: "A quiet, image-led site that lets buildings speak, with a project archive the practice edits itself.",
    scope: ["Web design", "Development", "Search & AI visibility"],
    image: northfold,
    year: "2025",
    brief: "An architecture practice with a growing body of work and a website nobody on the team could update.",
    approach: "A quiet, image-led site where the buildings do the talking, with a project archive the practice edits itself and pages written to be found in search.",
    shots: [
      { image: northfold, caption: "Buildings first, words second" },
      { image: northfold2, caption: "Interiors shown at full width" },
      { image: northfold3, caption: "Models and process in the archive" },
    ],
  },
  {
    slug: "kilo",
    name: "Kilo",
    sector: "Specialty coffee roaster",
    line: "A subscription shop with packaging to match, and an assistant that helps you pick a roast.",
    scope: ["Brand identity", "Development", "AI for websites"],
    image: kilo,
    year: "2025",
    brief: "A roaster with loyal local customers who wanted to sell subscriptions without a shop that feels like a spreadsheet.",
    approach: "New packaging and a subscription shop to match, with an assistant that asks how you drink your coffee and picks a roast for you.",
    shots: [
      { image: kilo, caption: "The shop, as warm as the roastery" },
      { image: kilo2, caption: "Packaging made to sit in a row" },
      { image: kilo3, caption: "A roast picked for how you drink it" },
    ],
  },
  {
    slug: "tally",
    name: "Tally",
    sector: "Personal finance app",
    line: "A product site and motion language for a money app that makes saving feel light.",
    scope: ["Web design", "Motion & 3D", "Development"],
    image: tally,
    year: "2026",
    brief: "A money app that wanted saving to feel light, not like homework, on its site and inside the product.",
    approach: "A product site and a motion language shared with the app: soft, bouncy and quick, so every number that moves tells you something.",
    shots: [
      { image: tally, caption: "A motion language for money" },
      { image: tally2, caption: "The app, shown in motion" },
      { image: tally3, caption: "Objects that make saving feel light" },
    ],
  },
];

/** Services that at least one project used, in menu order: the filters on the Work page. */
export const workFilters = services.filter((s) => projects.some((p) => p.scope.includes(s.title)));

/** Projects that used the given service; every project when the service is unknown or not given. */
export function projectsForService(slug: string | undefined): readonly Project[] {
  const service = workFilters.find((s) => s.slug === slug);
  return service ? projects.filter((p) => p.scope.includes(service.title)) : projects;
}

export const process = [
  {
    title: "Listen",
    body: "You tell us where you are and where you want to be. We agree on goals, scope and timeline before anything is drawn.",
  },
  {
    title: "Shape",
    body: "Structure, look and motion are worked out together and shown early, so you react to something real, not a slide.",
  },
  {
    title: "Build",
    body: "Design becomes a working site: content system, interactions, integrations and the foundations for search.",
  },
  {
    title: "Launch",
    body: "We go live, walk your team through everything and stay close while the first visitors arrive.",
  },
] as const;

export const principles = [
  {
    title: "One idea, fully made",
    body: "A strong site says one thing clearly. We find it early and let every decision serve it.",
  },
  {
    title: "Motion with a reason",
    body: "Nothing moves just because it can. Animation guides the eye, explains the product or sets the mood.",
  },
  {
    title: "Design and build, together",
    body: "The people who design your site also build it, so nothing gets lost between a file and the browser.",
  },
  {
    title: "Yours to run",
    body: "You leave with a site your team can edit and grow, and the knowledge to do it.",
  },
] as const;

export const navLinks = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/studio", label: "Studio" },
  { to: "/contact", label: "Contact" },
] as const;
