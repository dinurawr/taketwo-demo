import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-store";
import { FavoritesProvider } from "@/lib/favorites-store";
import { FollowsProvider } from "@/lib/follows-store";

/**
 * Type system (CSS variables are defined in globals.css):
 *
 * DM Sans          → everything (Take2 brand font). Weights: 700 major headings,
 *                    600 section headings and prices, 500 navigation and product
 *                    names, 400 descriptions. The old --font-geist / --font-nunito /
 *                    --font-bodoni / --font-barlow names all point at DM Sans.
 * Drop faces       → homepage drop titles only (data/drops.ts), one per brand:
 *                    Anton (Ember), Fraunces italic (Nilo), Bricolage Grotesque (Valley),
 *                    DM Serif Display italic (Halcyon), Space Grotesk (North Lane).
 *                    These are the partner brands' own looks, not Take2's.
 *
 * All the families load from ONE Google Fonts stylesheet <link>, not next/font/google.
 * Next 15.5's next/font/google loader (webpack AND Turbopack) can't parse the new
 * fonts.gstatic.com/l/font?kit=… URLs Google now serves, so any build that has to
 * fetch fonts fresh (e.g. a Vercel build-cache miss) fails — it broke production
 * deploys twice. A <link> is fetched by the browser at runtime, so nothing is
 * downloaded or parsed at build time.
 */
const FONTS_HREF =
  "https://fonts.googleapis.com/css2" +
  // UI: DM Sans only (Take2 brand font)
  "?family=DM+Sans:opsz,wght@9..40,400..700" +
  // Drop display faces
  "&family=Anton" +
  "&family=Bricolage+Grotesque:wght@600;800" +
  "&family=DM+Serif+Display:ital@1" +
  "&family=Fraunces:ital,wght@1,400;1,600" +
  "&family=Space+Grotesk:wght@500;700" +
  "&display=swap";

export const metadata: Metadata = {
  title: "Take2 Demo",
  description: "Sri Lanka's best brands. One app. One checkout. A demo of the Take2 app and seller dashboard.",
  // New file names (not app/icon.png etc.) so browsers that saved the old "tt" icon fetch the t2 one.
  icons: {
    icon: [
      { url: "/t2-favicon.ico", sizes: "256x256", type: "image/x-icon" },
      { url: "/t2-icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/t2-apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  // This is a phone-frame mockup demo — fully lock the browser zoom so the page
  // always renders at scale 1 (consistent on any deep link / direct load),
  // tapping a search input never triggers iOS Safari's focus-zoom (inputs are
  // < 16px), and pinch-zoom can't break the scaled phone illusion.
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_HREF} />
      </head>
      <body className="font-sans antialiased">
        <CartProvider>
          <FavoritesProvider>
            <FollowsProvider>{children}</FollowsProvider>
          </FavoritesProvider>
        </CartProvider>
      </body>
    </html>
  );
}
