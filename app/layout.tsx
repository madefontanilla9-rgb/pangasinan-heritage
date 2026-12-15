import type { Metadata, Viewport } from "next";
import "./globals.css";
import { HeaderNavigation } from "@/components/organisms/HeaderNavigation";
import { Footer } from "@/components/organisms/Footer";

export const metadata: Metadata = {
  title: { default: "Pamana · A Catalogue of Pangasinan Heritage", template: "%s · Pamana" },
  description: "A museum-style catalogue of Pangasinan's heritage sites: Hundred Islands, the Lingayen Gulf landing beach, the Manaoag Basilica and more.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1E2A4A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <HeaderNavigation />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
