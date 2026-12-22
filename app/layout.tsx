import type { Metadata } from "next";
import { GeistSerifRegular } from "geist/font/serif/regular";
import { Inter_Tight } from "next/font/google";
import "@silk-hq/components/layered-styles";
import { BookingDrawerProvider } from "./booking-drawer";
import { META } from "./content";
import { LogoSwitcher } from "./logo-switcher";
import { ModeShift } from "./mode-shift";
import "./globals.css";

// Altum's only family, in the three weights it uses (text, labels, buttons),
// and 600 for the menu's button.
const interTight = Inter_Tight({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  ...META,
  robots: { index: false, follow: false },
  // The icons and the manifest are files of this folder, from
  // RealFaviconGenerator: Next adds their tags by itself.
  other: { "apple-mobile-web-app-title": "iloveagency" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${interTight.variable} ${GeistSerifRegular.variable}`} data-hero="04" data-da="serif" data-cta="fabric" suppressHydrationWarning>
      <head>
        {/* The art direction's and the hero button's picks, from their cookies,
            before the first paint (Next's "preventing flash" guide); the
            switcher reads the same cookies. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var r=document.documentElement.dataset,c=document.cookie,m=c.match(/(?:^|; )iloveagency-cta=(flat|fabric)(?:;|$)/),d=c.match(/(?:^|; )iloveagency-da=(serif|sans)(?:;|$)/);if(m)r.cta=m[1];if(d)r.da=d[1]})()`,
          }}
        />
      </head>
      <body className="header-hero">
        <BookingDrawerProvider>{children}</BookingDrawerProvider>
        <ModeShift />
        <LogoSwitcher />
      </body>
    </html>
  );
}
