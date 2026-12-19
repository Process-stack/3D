import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../../public/fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const barlowCondensed = localFont({
  src: "../../public/fonts/barlow-condensed-latin-700-normal.woff2",
  variable: "--font-barlow-condensed",
  weight: "700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Xtreme Energy Drink — Crack Open the Moment",
  description:
    "Scroll through the Xtreme Classic 330 ml can, reveal its supplied formula, and explore six can designs from Agro Thai Foods.",
  openGraph: {
    title: "Xtreme Energy Drink — Crack Open the Moment",
    description: "Turn the Xtreme Classic can, crack it open, look inside the blend and explore the six can designs.",
    type: "website",
    images: [{ url: "/sequence/desktop/0204.avif", width: 1600, height: 900, alt: "Xtreme Classic 330 ml can" }],
  },
};

export const viewport: Viewport = { themeColor: "#030914", colorScheme: "dark" };

/**
 * Runs before first paint. The pinned scroll film is an enhancement:
 *  - no JS .................... the static editorial layout (default CSS)
 *  - reduced motion ........... the static layout
 *  - JS but slow/failed React . watchdog falls back to static after 6 s, and Film restores the film if React arrives late
 */
const boot = `(function(){var d=document.documentElement;d.dataset.js="1";
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
d.dataset.motion=rm?"static":"full";
d.dataset.profile=matchMedia("(max-aspect-ratio: 9/10)").matches?"mobile":"desktop";
if(!rm){setTimeout(function(){if(!d.dataset.ready){d.dataset.motion="static";d.dataset.watchdog="1"}},6000)}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${barlowCondensed.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
