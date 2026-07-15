import Link from "next/link";
import { CircleDot, Mail, MapPin, Phone } from "lucide-react";
import { themes } from "@/lib/data/themes";

export function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container-page py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <Link href="/" className="flex items-center gap-2 font-black text-lg mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <CircleDot className="h-5 w-5" />
            </span>
            ArbitreClub <span className="text-primary">Basket</span>
          </Link>
          <p className="text-sm text-slate-300 leading-relaxed">
            La plateforme de formation et d'évaluation des arbitres de club de basket-ball.
            Des cours complets, des quiz interactifs et un outil d'évaluation professionnel.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-sm uppercase tracking-wide text-primary-light">Formation</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            {themes.map((t) => (
              <li key={t.slug}>
                <Link href={`/formation/${t.slug}`} className="hover:text-white transition-colors">
                  {t.number}. {t.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-sm uppercase tracking-wide text-primary-light">Plateforme</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li><Link href="/quizz" className="hover:text-white transition-colors">Quizz</Link></li>
            <li><Link href="/evaluation" className="hover:text-white transition-colors">Évaluation des arbitres</Link></li>
            <li><Link href="/espace-arbitre" className="hover:text-white transition-colors">Mon espace arbitre</Link></li>
            <li><Link href="/responsable" className="hover:text-white transition-colors">Espace responsable</Link></li>
            <li><Link href="/formation" className="hover:text-white transition-colors">Tous les modules</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-sm uppercase tracking-wide text-primary-light">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> erwann.besson@gmail.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> 06 13 68 18 63</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Gymnase de Malteries, 67300 Schiltigheim</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ArbitreClub Basket — Plateforme de formation d'arbitres de club.</p>
          <p>Contenu pédagogique basé sur les règles officielles FIBA / FFBB.</p>
        </div>
      </div>
    </footer>
  );
}
