import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { bodyFont, displayFont } from "@/lib/fonts";
import { siteConfig } from "@/lib/site-config";
import { assetPath } from "@/lib/utils";
import "./globals.css";

export const metadata: Metadata = {
  ...siteConfig.seo,
  metadataBase: new URL(siteConfig.logo.origin),
  icons: { icon: assetPath(siteConfig.logo.favicon) },
  robots: { index: false, follow: false },
  openGraph: { ...siteConfig.seo, type: "website", locale: "en_AE", siteName: siteConfig.business.name, images: [{ url: assetPath(siteConfig.logo.openGraph), width: 1200, height: 630, alt: siteConfig.business.name }] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const style = { ...siteConfig.theme.colors, ...siteConfig.theme.fonts } as CSSProperties;
  return <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`} style={style}><body id="home">{children}</body></html>;
}
