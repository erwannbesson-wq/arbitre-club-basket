import { stats } from "@/lib/data/site-data";

export function Stats() {
  return (
    <section className="py-16 bg-secondary text-white">
      <div className="container-page grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-4xl md:text-5xl font-black text-primary">
              {s.value}
              <span className="text-2xl">{s.suffix}</span>
            </p>
            <p className="text-sm text-slate-300 mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
