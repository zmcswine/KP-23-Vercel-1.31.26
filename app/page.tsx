import Image from "next/image";
import ImageCarousel from "@/components/ImageCarousel";

const bioParagraphs = [
  "Hailing from the Westside of Atlanta, Georgia, KP is a rising hip-hop force blending melodic finesse with hard-hitting, heart-pounding energy. Her sound lives at the intersection of raw street truth and feminine power, delivering records that are as emotionally charged as they are unapologetically bold.",
  "KP’s music is driven by smooth melodies, confident cadence, and bass-heavy beats, creating a vibe that moves both the mind and the body. She effortlessly balances vulnerability and strength, bringing a fresh, elevated voice to Atlanta’s legacy of hip-hop while carving a lane uniquely her own.",
  "With every track, KP commands attention—her presence is magnetic, her delivery fearless, and her energy undeniable. Whether she’s floating over melodic hooks or snapping with precision bars, KP represents the new era of Southern rap: confident, stylish, emotionally real, and built to last.",
  "Rooted in her Westside upbringing and fueled by ambition, KP isn’t just making music; she’s building a movement that celebrates power, passion, and presence.",
];

const galleryImages = [
  { src: "/images/kp-confident.png", alt: "KP in pink – confident" },
  { src: "/images/kp-fierce.png", alt: "KP in pink – fierce" },
  { src: "/images/kp-silhouette.png", alt: "KP brand badge" },
  { src: "/images/kp-banner.png", alt: "KP YouTube banner" },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container heroGrid">
          <div className="card">
            <div className="kicker">Westside Atlanta • Hip-Hop / Rap</div>
            {/* Replace text logo with the KP badge */}
            <h1 className="srOnly">KP</h1>
            <div className="heroLogo" aria-hidden="true">
              <Image
                src="/images/kp-silhouette.png"
                alt=""
                width={140}
                height={140}
                priority
              />
            </div>
            <p className="subtitle">
              Melodic finesse + heart-pounding feminine energy — built for speakers, stages, and the
              replay button.
            </p>

            <div className="btnRow" style={{ marginTop: 16 }}>
              <a className="btn" href="/singles">Shop Singles</a>
              <a className="btn secondary" href="/merch">Shop Merch</a>
            </div>

            <div className="muted" style={{ marginTop: 12 }}>
              Booking: <a className="link" href="mailto:7mdoran7m@gmail.com">7mdoran7m@gmail.com</a>
              <span style={{ display: "inline-block", margin: "0 10px" }}>•</span>
              Phone: <a className="link" href="tel:+14042875569">+1 (404) 287-5569</a>
              <span style={{ display: "inline-block", margin: "0 10px" }}>•</span>
              IG: <a className="link" href="https://instagram.com/7Ment" target="_blank" rel="noreferrer">@7Ment</a>
            </div>
          </div>

          <div className="card">
            <div className="sectionTitle">About KP</div>
            {bioParagraphs.map((p, idx) => (
              <p key={idx} className="subtitle" style={{ marginTop: idx === 0 ? 10 : 12 }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionTitle">Photos</div>
          <ImageCarousel images={galleryImages} autoPlayInterval={4500} />
          <div className="muted" style={{ marginTop: 10 }}>
            Tip: Add more images anytime by dropping files into <code>/public/images</code> and adding
            them to <code>galleryImages</code> in <code>app/page.tsx</code>.
          </div>
        </div>
      </section>
    </main>
  );
}
