import type { Metadata } from "next";
import businessConfig from "@/config/business";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// ---------------------------------------------------------------------------
// Fonts
// ---------------------------------------------------------------------------
// Using system font stacks for zero-config builds. To use Google Fonts instead,
// replace these with next/font/google imports:
//
//   import { DM_Sans, Playfair_Display } from "next/font/google";
//   const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
//   const headingFont = Playfair_Display({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
//
// Then add `${bodyFont.variable} ${headingFont.variable}` to the <html> className.
// ---------------------------------------------------------------------------

export const metadata: Metadata = {
  title: {
    default: businessConfig.name,
    template: businessConfig.seo.titleTemplate,
  },
  description: businessConfig.seo.defaultDescription,
  metadataBase: new URL(businessConfig.seo.siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: businessConfig.name,
    images: [{ url: businessConfig.seo.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

/**
 * Generates inline CSS custom properties from the business config colors.
 * This is how the config file drives the entire site color scheme —
 * change a color in business.ts and every component updates automatically.
 */
function getColorCSSVariables(): React.CSSProperties {
  return {
    "--color-primary": businessConfig.colors.primary,
    "--color-secondary": businessConfig.colors.secondary,
    "--color-accent": businessConfig.colors.accent,
    "--color-dark": businessConfig.colors.dark,
    "--color-light": businessConfig.colors.light,
  } as React.CSSProperties;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={getColorCSSVariables()}>
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
