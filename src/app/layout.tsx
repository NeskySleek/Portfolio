import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteExperience } from "@/components/site-experience";
import { InteractionSounds } from "@/components/interaction-sounds";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const description = "Explore Newman Ogbo’s product and visual design portfolio—web and mobile experiences, scalable design systems, and products shaped from early concepts through launch.";

export const metadata: Metadata = {
  title: { default: "Newman Ogbo — Product Designer", template: "%s — Newman Ogbo" },
  description,
  metadataBase: new URL("https://newmanogbo.work"),
  openGraph: {
    title: "Newman Ogbo — Product & Visual Designer",
    description,
    type: "website",
    url: "/",
    images: [{ url: "/og/portfolio-preview.png", width: 1440, height: 1006, alt: "A preview of Newman Ogbo’s product and visual design portfolio" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Newman Ogbo — Product & Visual Designer",
    description,
    images: ["/og/portfolio-preview.png"]
  }
};

const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(!t)t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: themeScript}}/></head><body suppressHydrationWarning className={`${mono.variable} ${sans.variable}`}><ThemeProvider><InteractionSounds/><SiteExperience/><Header/><main>{children}</main><Footer/></ThemeProvider></body></html>;
}
