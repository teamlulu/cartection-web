import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import EnTete from "@/components/EnTete";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cartection",
  description: "Gérez votre collection de cartes Pokémon : extensions, recherche et progression.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-fond font-sans text-texte">
        <EnTete />
        <div className="mx-auto w-full max-w-6xl flex-1">{children}</div>
      </body>
    </html>
  );
}