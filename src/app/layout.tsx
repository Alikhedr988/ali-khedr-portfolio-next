import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono } from "next/font/google";
import PointerFX from "@/components/PointerFX";
import GrainOverlay from "@/components/GrainOverlay";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ali AlSheikh — Journalist · Photographer · Filmmaker · Musician",
  description:
    "Independent Syrian storyteller based in Beirut. Documentary film, photojournalism, music.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <GrainOverlay />
        <PointerFX />
        {children}
      </body>
    </html>
  );
}
