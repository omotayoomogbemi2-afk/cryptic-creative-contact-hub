// All editable site content lives here.
export const CONTACT = {
  email: "victoromogbrmi@gmail.com",
  whatsappUrl: `https://wa.me/2349020137358?text=${encodeURIComponent("Hi Cryptic AI Studio, I'd like to discuss a video ad project.")}`,
  tiktokUrl: "https://www.tiktok.com/@heycryptic",
};

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const V = "https://storage.googleapis.com/gtv-videos-bucket/sample/";
export const SHOWREEL = V + "ForBiggerBlazes.mp4";

export const CATEGORIES = ["All", "Product Commercials", "UGC Ads", "Cinematic Ads", "Animation", "Social Ads"] as const;

export const WORKS = [
  { title: "Aurum — Fragrance Launch", category: "Product Commercials", video: V + "ForBiggerEscapes.mp4", size: "lg" },
  { title: "Nightdrive", category: "Cinematic Ads", video: V + "ForBiggerJoyrides.mp4", size: "sm" },
  { title: "Glow Routine", category: "UGC Ads", video: V + "ForBiggerFun.mp4", size: "sm" },
  { title: "Dreamforge", category: "Animation", video: V + "ForBiggerMeltdowns.mp4", size: "sm" },
  { title: "Pulse Sneakers", category: "Social Ads", video: V + "ForBiggerBlazes.mp4", size: "sm" },
  { title: "Echoes of Tomorrow", category: "Cinematic Ads", video: V + "ForBiggerEscapes.mp4", size: "lg" },
  { title: "Brew & Co.", category: "Product Commercials", video: V + "ForBiggerFun.mp4", size: "sm" },
  { title: "Daily Unbox", category: "UGC Ads", video: V + "ForBiggerJoyrides.mp4", size: "sm" },
] as const;

export const SERVICES = [
  ["AI Product Commercials", "Studio-grade product films without the studio, crafted to sell."],
  ["AI UGC Video Ads", "Authentic, creator-style ads that feel native and convert."],
  ["Cinematic Brand Advertisements", "Story-led films that give your brand a lasting presence."],
  ["AI Animation and Storytelling", "Imaginative worlds and characters brought to life."],
  ["Social Media Video Ads", "Scroll-stopping cuts built for every platform and format."],
] as const;

export const PROCESS = [
  ["Discovery & Brief", "We learn your brand, audience and goals to shape a clear direction."],
  ["Concept & Script", "Ideas become a story, a script and a visual moodboard."],
  ["AI Production", "We generate and direct every shot with cinematic intent."],
  ["Editing & Refinement", "Pacing, sound and colour polished until every frame lands."],
  ["Final Delivery", "Ready-to-run files in every format your campaign needs."],
] as const;

export const WHY = [
  ["Creativity", "Original ideas, never templates."],
  ["Storytelling", "Every ad carries a narrative people remember."],
  ["Attention to Detail", "Frame-by-frame care in every cut."],
  ["Visual Quality", "Cinematic looks that rival traditional production."],
  ["Idea-to-Ad Transformation", "From a rough thought to a finished ad, fast."],
] as const;

export const PROJECT_TYPES = ["Product Commercial", "UGC Ad", "Cinematic Brand Ad", "Animation", "Social Media Ad", "Other"];
export const BUDGETS = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+"];
