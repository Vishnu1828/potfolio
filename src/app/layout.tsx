import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black, JetBrains_Mono } from "next/font/google";
import { site } from "@/data/site";
import { resumeHref } from "@/lib/resume";
import { jsonLdScript, personJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/animation/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FlashlightOverlay } from "@/features/flashlight/FlashlightOverlay";
import { SoundEffects } from "@/features/sound/SoundEffects";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "swap",
  weight: "400",
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seoTitle, template: `%s | ${site.name}` },
  description: site.seoDescription,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Vishnu R",
    "Full Stack Software Engineer",
    "React",
    "Next.js",
    "NestJS",
    "React Native",
    "PixiJS",
    "Bluetooth Low Energy",
    "IoT",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: site.seoTitle,
    description: site.seoDescription,
  },
  twitter: { card: "summary_large_image", title: site.seoTitle, description: site.seoDescription },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0F1E2E",
  colorScheme: "dark",
};

/**
 * Runs before first paint: marks the document as animation-capable only when
 * the visitor has not asked for reduced motion, which lets CSS pre-hide
 * entrance animations without ever hiding content from anyone else.
 */
const bootScript = `(function(){try{var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.setAttribute("data-motion","on")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${archivoBlack.variable} ${jetBrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-on-accent"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Navbar resumeHref={resumeHref} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <FlashlightOverlay />
          <SoundEffects />
        </SmoothScrollProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(personJsonLd()) }} />
      </body>
    </html>
  );
}
