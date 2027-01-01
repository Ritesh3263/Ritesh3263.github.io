import type { Metadata } from "next";
import Script from 'next/script'
import { origin, person, title, description } from "@/data/content";
import "./globals.css";
import "./responsive.css";
import "./finish.css";
import "./hero.css";
import "./viewport.css";
import "./services.css";
import "./work.css";
import { meta } from "@/data/meta";
import { SmoothSnapProvider } from "@/components/SmoothSnapProvider";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  ...meta(title, description, "/"),
  icons: { icon: "/rk.svg", apple: "/touch.png" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/inter.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/big-shoulders.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SmoothSnapProvider>{children}</SmoothSnapProvider>
        <Script
          strategy="afterInteractive"
          src="https://chatmile.vercel.app/widget.js"
          data-bot-id="zero-mile-digital"
          data-position="right"
        />
      </body>
    </html>
  );
}
