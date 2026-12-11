import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Montserrat, Sora } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { Shell } from "@/os/Shell";

// The only three typefaces on the site: Sora for display, DM Sans for reading, Montserrat for the OS chrome.
const sora = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mont = Montserrat({ subsets: ["latin"], variable: "--font-ui", display: "swap" });

export const metadata: Metadata = {
  // The live address for share cards and links; set SITE_URL (e.g. https://your-domain.com) when the domain is ready.
  metadataBase: new URL(process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")),
  title: {
    default: `${PROFILE.fullName}: AI/ML engineer in training`,
    template: `%s · ${PROFILE.fullName}`,
  },
  description:
    "Swapnil Ghosh builds AI systems where the model proposes and the code decides. His portfolio is a desk you can play with: throw his name around, zoom into his case studies, play his playlist and ask him anything.",
  openGraph: {
    title: `${PROFILE.fullName}: AI/ML engineer in training`,
    description: "A desk you can play with: project folders, a year of GitHub, his playlist and an assistant that answers questions about him.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1f4d3c" };

// Before paint: restore the saved theme, but only a theme that still exists.
const boot = `(function(){try{var t=localStorage.getItem('sg-theme');if(t==='mat'||t==='graphite'||t==='paper')document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="mat" className={`${sora.variable} ${dm.variable} ${mont.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <Shell>{children}</Shell>
        {/* Vercel serves the analytics script at /_vercel/insights; anywhere else it would only 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
