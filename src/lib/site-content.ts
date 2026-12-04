import silk from "@/assets/videos/silk_elements_ugc_ad_9x16_v2.mp4.asset.json";
import glovo from "@/assets/videos/glovo.mp4.asset.json";
import kayla from "@/assets/videos/kayla.mp4.asset.json";
import monster from "@/assets/videos/monster_final_reduced.mp4.asset.json";
import opay from "@/assets/videos/opay_final_reduced.mp4.asset.json";
import magicChoco from "@/assets/videos/magic_choco.mp4.asset.json";
import academie from "@/assets/videos/academie_collagene_reduced.mp4.asset.json";
import fearless from "@/assets/videos/fearless.mp4.asset.json";
// All editable site content lives here.
export const CONTACT = {
  email: "victoromogbemi@gmail.com",
  whatsappUrl: `https://wa.me/2349020137358?text=${encodeURIComponent("Hi Cryptic AI Studio, I'd like to discuss a video ad project.")}`,
  tiktokUrl: "https://www.tiktok.com/@heycryptic",
  instagramUrl: "https://www.instagram.com/heycryptic",
};

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const SHOWREEL = magicChoco.url;

export const CATEGORIES = ["All", "Product Commercials", "UGC Ads", "Cinematic Ads", "Social Ads"] as const;

export const WORKS = [
  { title: "Kayla", category: "Cinematic Ads", video: kayla.url, size: "lg" },
  { title: "Monster Energy", category: "Product Commercials", video: monster.url, size: "sm" },
  { title: "Silk Elements", category: "UGC Ads", video: silk.url, size: "sm" },
  { title: "Opay", category: "Social Ads", video: opay.url, size: "sm" },
  { title: "Glovo", category: "Social Ads", video: glovo.url, size: "sm" },
  { title: "Académie Collagène", category: "Product Commercials", video: academie.url, size: "sm" },
  { title: "Magic Choco", category: "Cinematic Ads", video: magicChoco.url, size: "sm" },
  { title: "FEARLESS", category: "Cinematic Ads", video: fearless.url, size: "sm" },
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

// Hero background clips — add or remove entries to change the rotation.
export const HERO_VIDEOS = [
  { src: kayla.url, label: "Cinematic Ad" },
  { src: monster.url, label: "Product Commercial" },
  { src: silk.url, label: "UGC Ad" },
  { src: opay.url, label: "Social Ad" },
  { src: glovo.url, label: "Social Ad" },
  { src: academie.url, label: "Product Commercial" },
  { src: magicChoco.url, label: "Cinematic Ad" },
  { src: fearless.url, label: "Cinematic Ad" },
];
