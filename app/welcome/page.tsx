import { Header } from "@/components/layout/Header";
import { SimplifiedHero } from "@/components/home/SimplifiedHero";
import { FlattenedFooter } from "@/components/layout/FlattenedFooter";

export default function WelcomePage() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <SimplifiedHero />
      <FlattenedFooter />
    </div>
  );
}
