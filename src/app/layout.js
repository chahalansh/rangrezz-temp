import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Rye } from "next/font/google";

const rye = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-rye",
});

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// ✅ Full SEO + Social metadata (updated for National Theatre Fest)
export const metadata = {
  title: "Rangrezz | National Theatre Fest by Chitkara University",
  description:
    "Rangrezz is Chitkara University's National Theatre Fest celebrating the spirit of stage, drama, and performance. Experience Dastaan-e-Rangmanch, Raunaq, Yaadein, and more!",
  keywords: [
    "Rangrezz",
    "National Theatre Fest",
    "Chitkara University",
    "Stage Play",
    "Drama",
    "Performing Arts",
    "Raunaq",
    "Yaadein",
    "Dastaan-e-Rangmanch",
    "College Fest",
    "Cultural Festival",
  ],
  authors: [{ name: "Chitkara University" }],
  metadataBase: new URL("https://rangrezz.chitkara.edu.in"),
  openGraph: {
    title: "Rangrezz | National Theatre Fest by Chitkara University",
    description:
      "Celebrate the art of theatre at Rangrezz — Chitkara University's National Theatre Fest featuring iconic events like Dastaan-e-Rangmanch, Raunaq, and Yaadein.",
    url: "https://rangrezz.chitkara.edu.in",
    siteName: "Rangrezz",
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
        alt: "Rangrezz | National Theatre Fest by Chitkara University",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rangrezz | National Theatre Fest by Chitkara University",
    description:
      "Step into the world of theatre and storytelling at Rangrezz — Chitkara University's National Theatre Fest.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Rye&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
