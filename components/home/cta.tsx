import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
      <div className="container-page text-center max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-black mb-4">Prêt à devenir un arbitre plus confiant ?</h2>
        <p className="text-orange-50 mb-8 leading-relaxed">
          Rejoignez les arbitres du club qui progressent chaque semaine grâce à des cours complets, des quiz
          et un suivi de progression personnalisé.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" variant="white">
            <Link href="/formation">
              Démarrer le thème 1 <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
            <a href="mailto:erwann.besson@gmail.com">Nous contacter</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
