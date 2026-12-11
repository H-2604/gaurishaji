import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { site, heroImage } from "@/content";

export const metadata: Metadata = {
  metadataBase: new URL("https://gaurishaji.vercel.app"),
  title: `${site.name} | ${site.role}`,
  description: `${site.name}, ${site.role.toLowerCase()} in ${site.location}. ${site.intro}`,
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.intro,
    images: [heroImage.src],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
