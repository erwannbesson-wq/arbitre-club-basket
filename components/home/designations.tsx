import { CalendarDays, Users } from "lucide-react";
import { getCurrentDesignations } from "@/lib/actions";
import { DesignationMatch } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

function MatchRow({ match }: { match: DesignationMatch }) {
  const hasArbitres = match.arbitre1 || match.arbitre2;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 rounded-xl border border-border p-4">
      <Badge variant="surface" className="shrink-0 w-fit">
        {match.categorie}
      </Badge>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-secondary text-sm truncate">
          {match.locaux || "?"} <span className="text-slate-400 font-normal">vs</span> {match.visiteurs || "?"}
        </p>
        <p className="text-xs text-slate-500">
          {[match.jour, match.heure, match.lieu].filter(Boolean).join(" — ") || "Horaire à confirmer"}
        </p>
      </div>
      <div className="text-xs sm:text-right shrink-0">
        {hasArbitres ? (
          <p className="text-slate-600">
            <span className="font-semibold text-secondary">{match.arbitre1 || "—"}</span>
            {match.arbitre2 && <> {" & "}<span className="font-semibold text-secondary">{match.arbitre2}</span></>}
          </p>
        ) : (
          <p className="text-slate-400">Arbitres à désigner</p>
        )}
      </div>
    </div>
  );
}

export async function Designations() {
  const data = await getCurrentDesignations();
  if (!data || (data.adultes.length === 0 && data.jeunes.length === 0)) return null;

  return (
    <section className="py-16 bg-surface">
      <div className="container-page">
        <div className="max-w-2xl mb-10">
          <span className="text-primary font-bold text-sm uppercase tracking-wide">Cette semaine</span>
          <h2 className="text-3xl font-black text-secondary mt-2 mb-3 flex items-center gap-2">
            <CalendarDays className="h-7 w-7 text-primary" /> Désignations du week-end
          </h2>
          <p className="text-slate-600">{data.weekLabel}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {data.adultes.length > 0 && (
            <div>
              <h3 className="font-bold text-secondary mb-4 flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> Adultes
              </h3>
              <div className="space-y-3">
                {data.adultes.map((m, i) => (
                  <MatchRow key={i} match={m} />
                ))}
              </div>
            </div>
          )}
          {data.jeunes.length > 0 && (
            <div>
              <h3 className="font-bold text-secondary mb-4 flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> Jeunes
              </h3>
              <div className="space-y-3">
                {data.jeunes.map((m, i) => (
                  <MatchRow key={i} match={m} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
