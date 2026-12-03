import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
const inter = Inter({ subsets: ["latin"], display: "swap" });

const GA_ID = "G-74RS20CBEJ";
const ADSENSE_CLIENT = "ca-pub-2253099061976861";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aprilgamer.com"), // unga real domain podunga
  title: {
    default: "AprilGamer — Play Free Games Online",
    template: "%s | AprilGamer",
  },
  description: "Play thousands of free browser games. No download needed.",
  openGraph: {
    title: "AprilGamer — Play Free Games Online",
    description: "Play thousands of free browser games. No download needed.",
    siteName: "AprilGamer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        {process.env.NODE_ENV === "production" && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
      </head>

    
<body className={`${inter.className} min-h-screen flex flex-col bg-white text-black dark:bg-gray-950 dark:text-white transition-colors duration-300`}>
      
      <ThemeProvider>
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
          id="gtag-script"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </ThemeProvider>
      </body>
    </html>
  );
}