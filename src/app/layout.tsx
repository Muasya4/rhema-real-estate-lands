import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { getSiteUrl } from "@/lib/seo/site-url";
import { getPublicSiteContent } from "@/lib/site-content/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPublicSiteContent();

  return {
    metadataBase: getSiteUrl() ?? undefined,
    title: {
      default: content["site.metaTitle"],
      template: "%s | Rhema Real Estates",
    },
    description: content["site.metaDescription"],
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/icon-48.png?v=20261204", type: "image/png", sizes: "48x48" },
        { url: "/favicon.ico?v=20261204", type: "image/x-icon", sizes: "32x32" },
        { url: "/icon.png?v=20261204", type: "image/png", sizes: "64x64" },
      ],
      apple: [
        { url: "/apple-icon.png?v=20261204", type: "image/png", sizes: "180x180" },
      ],
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
