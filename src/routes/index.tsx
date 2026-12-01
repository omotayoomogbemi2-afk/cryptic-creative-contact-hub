import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { About, Footer, Hero, Navbar, Process, Services, VideoLightbox, Why, Works } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { SHOWREEL } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cryptic AI Studio — Cinematic AI Video Ads" },
      { name: "description", content: "Cinematic AI-generated video ads that capture attention and make brands unforgettable." },
      { property: "og:title", content: "Cryptic AI Studio — Cinematic AI Video Ads" },
      { property: "og:description", content: "Turning Ideas into Visual Experiences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [video, setVideo] = useState<{ src: string; title: string } | null>(null);
  return (
    <div className="grain">
      <Navbar />
      <main>
        <Hero onShowreel={() => setVideo({ src: SHOWREEL, title: "Showreel" })} />
        <About />
        <Works onOpen={(src, title) => setVideo({ src, title })} />
        <Services />
        <Process />
        <Why />
        <Contact />
      </main>
      <Footer />
      <VideoLightbox video={video} onClose={() => setVideo(null)} />
    </div>
  );
}
