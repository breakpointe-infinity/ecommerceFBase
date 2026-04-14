import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrustBanner } from "@/components/home/TrustBanner";
import { CompetitiveMatrix } from "@/components/home/CompetitiveMatrix";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBanner />
        <CompetitiveMatrix />
      </main>
      <Footer />
    </div>
  );
}
