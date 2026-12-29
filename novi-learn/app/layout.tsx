import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./tw.css";
import "./globals.css";
const font = DM_Sans({ subsets: ["latin"] });
export const metadata: Metadata = {
  metadataBase: new URL("https://novi-learn.com"),
  title: "Novi Learn: Community and Practical English Learning",
  description: "Discover Novi Learn, an education community for Myanmar learners. Explore Project Based English and take a free English level test.",
  robots: { index: process.env.NEXT_PUBLIC_LAUNCHED === "1" }, // hidden from search until launch
  openGraph: { siteName: "Novi Learn", type: "website", images: ["/images/hero.png"] },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={font.className}>{children}</body></html>;
}
