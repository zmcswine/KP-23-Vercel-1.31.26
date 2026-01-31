import "./globals.css";
import NavTabs from "../components/NavTabs";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KP | Official Site",
  description: "KP — Westside Atlanta hip-hop artist. Music, photos, and booking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="nav">
          <div className="container navInner">
            <Link href="/" className="brandBadge" aria-label="KP home">
              <Image
                src="/images/kp-silhouette.png"
                alt="KP brand badge"
                width={44}
                height={44}
                priority
              />
            </Link>
            <NavTabs />
          </div>
        </header>

        {children}

        <footer className="footer">
          <div className="container">
            <div>© {new Date().getFullYear()} KP. All rights reserved.</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
