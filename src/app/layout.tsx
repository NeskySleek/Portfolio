import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SiteExperience } from "@/components/site-experience";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = { title: { default: "Newman Ogbo — Product Designer", template: "%s — Newman Ogbo" }, description: "Independent product designer turning complex systems into clear, useful digital products.", metadataBase: new URL("https://newmanogbo.com"), openGraph: { title: "Newman Ogbo — Product Designer", description: "Clear thinking. Useful products. Human outcomes.", type: "website" } };

const themeScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(!t)t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: themeScript}}/></head><body suppressHydrationWarning className={`${mono.variable} ${sans.variable}`}><ThemeProvider><SiteExperience/><Header/><main>{children}</main><Footer/></ThemeProvider></body></html>;
}
