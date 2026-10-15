import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "@fontsource/figtree/800.css";
import "@fontsource/figtree/900.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import BackToTop from "@/components/BackToTop";
import { site } from "@/lib/data";

export const metadata = {
  title: { default: "VOLTRA 26 — National Level Technical Symposium | SAEC", template: "%s · VOLTRA 26" },
  description: site.description,
  keywords: ["VOLTRA 26", "symposium", "Syed Ammal Engineering College", "ECE", "BME", "paper presentation", "Ramanathapuram"],
  openGraph: {
    title: "VOLTRA 26 — National Level Technical Symposium",
    description: site.description,
    images: ["/images/circuit-chip.jpg"],
    type: "website",
  },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">Skip to content</a>
        <SmoothScroll>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
