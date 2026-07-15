import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://abitre-club.vercel.app"),
  title: {
    default: "ArbitreClub Basket — Formation et évaluation des arbitres de basket-ball",
    template: "%s | ArbitreClub Basket",
  },
  description:
    "Plateforme pédagogique complète pour la formation et l'évaluation des arbitres de club de basket-ball : cours détaillés, quiz interactifs, suivi de progression et outil d'évaluation professionnel.",
  keywords: [
    "arbitre basket-ball",
    "formation arbitrage basket",
    "règles basket-ball",
    "évaluation arbitre",
    "FIBA",
    "FFBB",
    "école d'arbitrage",
  ],
  openGraph: {
    title: "ArbitreClub Basket — Formation et évaluation des arbitres de basket-ball",
    description:
      "Cours complets, quiz interactifs, tableau de bord de progression et outil d'évaluation des arbitres de club.",
    type: "website",
    locale: "fr_FR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
