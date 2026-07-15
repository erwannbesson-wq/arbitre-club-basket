import { Hero } from "@/components/home/hero";
import { Presentation } from "@/components/home/presentation";
import { Designations } from "@/components/home/designations";
import { Parcours } from "@/components/home/parcours";
import { Stats } from "@/components/home/stats";
import { Cta } from "@/components/home/cta";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Hero />
      <Presentation />
      <Designations />
      <Parcours />
      <Stats />
      <Cta />
    </>
  );
}
