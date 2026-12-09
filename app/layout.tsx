import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font" });

export const metadata: Metadata = {
  title: "Bali Yogalaya — Yoga Teacher Training and Retreats in Bali",
  description: "Yoga Alliance certified 100, 200, 300 and 500 hour yoga teacher training and retreats in Ubud, Bali.",
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('js-ready')},2500)" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
