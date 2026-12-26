import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saraswatam - Online Learning & Books",
  description: "Saraswatam Educational & Vedic Books Store",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 5.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      >
         <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/img/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/img/logo/yantra-emblem.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#de9443" />
        <meta name="apple-mobile-web-app-title" content="Saraswatam" />
        <link rel="stylesheet" href="/css/all.min.css" />
        <link rel="stylesheet" href="/css/bootstrap.min.css" />

        <link rel="stylesheet" href="/css/animate.css" />
        <link rel="stylesheet" href="/css/icomoon.css" />
        <link rel="stylesheet" href="/css/magnific-popup.css" />
        <link rel="stylesheet" href="/css/meanmenu.css" />
        <link rel="stylesheet" href="/css/nice-select.css" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/main.css" />
      </head>

      <body className="min-h-full flex flex-col">

<a
  href="https://wa.me/917669697444"
  target="_blank"
  rel="noopener noreferrer"
  className="whatsapp-float"
>
  <i className="fa-brands fa-whatsapp"></i>
</a>

<button id="back-top" className="back-to-top">
  <i className="fa-solid fa-chevron-up"></i>
</button>
    
  <Header></Header>
        {children}
        <Footer></Footer>
      
         <Script src="/js/jquery-3.7.1.min.js" strategy="afterInteractive" />

        {/* Bootstrap */}
        <Script src="/js/bootstrap.bundle.min.js" strategy="afterInteractive" />

        {/* Plugins */}
        
        <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.meanmenu.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.nice-select.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.counterup.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.waypoints.js" strategy="afterInteractive" />
        <Script src="/js/wow.min.js" strategy="afterInteractive" />
        <Script src="/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/js/viewport.jquery.js" strategy="afterInteractive" />
            <Script src="/js/ajax-mail.js" strategy="afterInteractive" />
        <Script src="/js/main.js" strategy="afterInteractive" />
        
         </body>
    </html>
  );
}
