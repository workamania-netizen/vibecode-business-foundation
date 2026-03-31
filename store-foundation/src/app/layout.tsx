import type { Metadata } from "next";
import storeConfig from "@/config/store";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: storeConfig.name,
    template: storeConfig.seo.titleTemplate,
  },
  description: storeConfig.seo.defaultDescription,
  metadataBase: new URL(storeConfig.seo.siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: storeConfig.name,
    images: [{ url: storeConfig.seo.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

function getColorCSSVariables(): React.CSSProperties {
  return {
    "--color-primary": storeConfig.colors.primary,
    "--color-secondary": storeConfig.colors.secondary,
    "--color-accent": storeConfig.colors.accent,
    "--color-dark": storeConfig.colors.dark,
    "--color-light": storeConfig.colors.light,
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
        <CartProvider>
          <main className="flex-1">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
