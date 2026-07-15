"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, CircleDot, LayoutDashboard, ClipboardCheck, ClipboardList, Home, GraduationCap, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { themes } from "@/lib/data/themes";

const navLinks = [
  { href: "/", label: "Accueil", icon: Home },
  { href: "/formation", label: "Formation", icon: GraduationCap },
  { href: "/quizz", label: "Quizz", icon: ClipboardList },
  { href: "/evaluation", label: "Évaluation", icon: ClipboardCheck },
  { href: "/espace-arbitre", label: "Mon espace", icon: LayoutDashboard },
  { href: "/responsable", label: "Responsable", icon: ShieldCheck },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [formationOpen, setFormationOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-black text-secondary text-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <CircleDot className="h-5 w-5" />
          </span>
          <span>
            ArbitreClub <span className="text-primary">Basket</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            if (link.href === "/formation") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setFormationOpen(true)}
                  onMouseLeave={() => setFormationOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-semibold transition-colors",
                      active ? "bg-orange-50 text-primary-dark" : "text-secondary hover:bg-surface"
                    )}
                  >
                    {link.label}
                  </Link>
                  {formationOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72">
                      <div className="rounded-xl border border-border bg-white shadow-lg p-2">
                        {themes.map((t) => (
                          <Link
                            key={t.slug}
                            href={`/formation/${t.slug}`}
                            className="block rounded-lg px-3 py-2 text-sm text-secondary hover:bg-surface"
                          >
                            <span className="font-semibold text-primary">Thème {t.number}.</span>{" "}
                            {t.shortTitle}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-colors",
                  active ? "bg-orange-50 text-primary-dark" : "text-secondary hover:bg-surface"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <Link href="/formation">Commencer la formation</Link>
          </Button>
        </div>

        <button
          className="md:hidden text-secondary"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="container-page py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-secondary hover:bg-surface"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
