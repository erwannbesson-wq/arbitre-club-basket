import * as XLSX from "xlsx";
import { DesignationMatch } from "@/lib/types";

// Colonnes reconnues dans l'en-tête de chaque section (Adultes / Jeunes) du fichier Excel du club.
// L'ordre des colonnes varie d'une semaine à l'autre dans le fichier source (parfois une colonne
// "Formateur" est présente, parfois non) : on identifie donc chaque colonne par son intitulé plutôt
// que par sa position, ce qui rend le parsing robuste aux petites variations de mise en forme.
const HEADER_ALIASES: Record<string, keyof DesignationMatch> = {
  "catégorie": "categorie",
  "categorie": "categorie",
  "locaux": "locaux",
  "visiteurs": "visiteurs",
  jour: "jour",
  heure: "heure",
  lieu: "lieu",
  "arbitre 1": "arbitre1",
  "arbitre1": "arbitre1",
  "arbitre 2": "arbitre2",
  "arbitre2": "arbitre2",
};

function normalizeCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return value.toLocaleDateString("fr-FR");
  return String(value).trim();
}

function isSectionMarker(cell: string): "adultes" | "jeunes" | null {
  const clean = cell.trim().toUpperCase();
  if (clean === "ADULTES") return "adultes";
  if (clean === "JEUNES") return "jeunes";
  return null;
}

export interface ParsedDesignations {
  weekLabel: string;
  adultes: DesignationMatch[];
  jeunes: DesignationMatch[];
}

export function parseDesignationsWorkbook(buffer: Buffer): ParsedDesignations {
  const workbook = XLSX.read(buffer, { type: "buffer", cellDates: true });
  if (workbook.SheetNames.length === 0) {
    throw new Error("Le fichier ne contient aucune feuille.");
  }
  // On prend la dernière feuille du classeur : par convention, le fichier du club ajoute
  // une nouvelle feuille (onglet) à droite pour chaque nouveau week-end.
  const sheetName = workbook.SheetNames[workbook.SheetNames.length - 1];
  const sheet = workbook.Sheets[sheetName];
  const rows: unknown[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: null, raw: false });

  const weekLabelRaw = normalizeCell(rows[0]?.[0]);
  const weekLabel = weekLabelRaw || sheetName;

  const adultes: DesignationMatch[] = [];
  const jeunes: DesignationMatch[] = [];

  let currentSection: "adultes" | "jeunes" | null = null;
  let columnMap: Partial<Record<keyof DesignationMatch, number>> = {};

  for (const row of rows) {
    const firstCell = normalizeCell(row?.[0]);
    const section = isSectionMarker(firstCell);
    if (section) {
      currentSection = section;
      columnMap = {};
      continue;
    }
    if (!currentSection) continue;

    // Ligne d'en-tête de la section (contient "Catégorie")
    if (firstCell.toLowerCase() === "catégorie" || firstCell.toLowerCase() === "categorie") {
      columnMap = {};
      row.forEach((cell, idx) => {
        const key = normalizeCell(cell).toLowerCase();
        const mapped = HEADER_ALIASES[key];
        if (mapped) columnMap[mapped] = idx;
      });
      continue;
    }

    // Ligne vide -> fin de section
    if (!firstCell) continue;

    // Ligne de match : on a besoin au minimum d'une colonne "categorie" repérée
    if (columnMap.categorie === undefined) continue;

    const get = (key: keyof DesignationMatch) => {
      const idx = columnMap[key];
      return idx === undefined ? "" : normalizeCell(row[idx]);
    };

    const locaux = get("locaux");
    const visiteurs = get("visiteurs");

    // On ignore les lignes de catégorie sans aucune rencontre renseignée (case vide dans le fichier).
    if (!locaux && !visiteurs) continue;

    const match: DesignationMatch = {
      categorie: firstCell,
      locaux,
      visiteurs,
      jour: get("jour"),
      heure: get("heure"),
      lieu: get("lieu"),
      arbitre1: get("arbitre1"),
      arbitre2: get("arbitre2"),
    };

    (currentSection === "adultes" ? adultes : jeunes).push(match);
  }

  return { weekLabel, adultes, jeunes };
}
