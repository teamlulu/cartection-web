import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import EnTete from "@/components/EnTete";
import PiedDePage from "@/components/PiedDePage";
import BandeauHorsLigne from "@/components/BandeauHorsLigne";
import EnregistrerSW from "@/components/EnregistrerSW";
import SynchroCollection from "@/components/SynchroCollection";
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
  icons: { apple: "/icons/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Cartection", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1e3a8a" },
    { media: "(prefers-color-scheme: dark)", color: "#12151c" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-fond font-sans text-texte">
        <EnregistrerSW />
        <BandeauHorsLigne />
        <Suspense fallback={null}>
          <SynchroCollection />
        </Suspense>
        <EnTete />
        <div className="mx-auto w-full max-w-6xl flex-1">{children}</div>
        <PiedDePage />
      </body>
    </html>
  );
}