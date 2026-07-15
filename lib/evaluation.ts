"use client";

import { RefereeEvaluation } from "@/lib/types";

export {
  scoreOptions,
  criteriaLabels,
  criteriaGroups,
  groupLabels,
  computeCategoryScore,
  computeScoreTotal,
  computeNoteGlobale,
  getMentionFromRatio,
  buildEvaluation,
  mapDbEvaluation,
  type EvaluationDbRow,
  type BuildEvaluationInput,
} from "@/lib/evaluation-utils";

import { criteriaGroups, criteriaLabels, groupLabels } from "@/lib/evaluation-utils";

export async function exportEvaluationPdf(evaluation: RefereeEvaluation) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const marginX = 48;
  let y = 56;

  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, 595, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Fiche d'évaluation par match", marginX, 40);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("ArbitreClub Basket — Formation arbitre club", marginX, 62);

  y = 118;
  doc.setTextColor(11, 31, 58);
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text(evaluation.refereeName, marginX, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  const infoLines = [
    `Date du match : ${new Date(evaluation.matchDate).toLocaleDateString("fr-FR")}    Catégorie : ${evaluation.categorie}`,
    `${evaluation.equipeA} vs ${evaluation.equipeB}${evaluation.scoreFinal ? `  —  Score final : ${evaluation.scoreFinal}` : ""}`,
    `1er arbitre : ${evaluation.arbitre1 || "—"}    2e arbitre : ${evaluation.arbitre2 || "—"}`,
    `Formateur : ${evaluation.formateur || "—"}    Lieu : ${evaluation.lieu || "—"}    Week-end : ${evaluation.weekEnd || "—"}`,
  ];
  y += 18;
  for (const line of infoLines) {
    doc.text(line, marginX, y);
    y += 15;
  }

  y += 14;
  doc.setFillColor(249, 115, 22);
  doc.rect(marginX, y, 500, 44, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(`Score total : ${evaluation.scoreTotal} / ${evaluation.scoreMax}   —   Note globale : ${evaluation.noteGlobale}/20`, marginX + 12, y + 20);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Mention : ${evaluation.mention}`, marginX + 12, y + 36);

  y += 70;
  doc.setTextColor(11, 31, 58);

  const sections: { title: string; keys: readonly (keyof typeof criteriaLabels)[] }[] = [
    { title: `${groupLabels.administratif} — ${evaluation.categoryScores.administratif.score}/${evaluation.categoryScores.administratif.max}`, keys: criteriaGroups.administratif },
    { title: `${groupLabels.contacts} — ${evaluation.categoryScores.contacts.score}/${evaluation.categoryScores.contacts.max}`, keys: criteriaGroups.contacts },
    { title: `${groupLabels.violations} — ${evaluation.categoryScores.violations.score}/${evaluation.categoryScores.violations.max}`, keys: criteriaGroups.violations },
    { title: `${groupLabels.mecanique} — ${evaluation.categoryScores.mecanique.score}/${evaluation.categoryScores.mecanique.max}`, keys: criteriaGroups.mecanique },
  ];

  for (const section of sections) {
    if (y > 720) {
      doc.addPage();
      y = 56;
    }
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(section.title, marginX, y);
    y += 16;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    for (const key of section.keys) {
      if (y > 760) {
        doc.addPage();
        y = 56;
      }
      doc.text(criteriaLabels[key], marginX + 8, y);
      doc.text(`${evaluation.scores[key]} / 4`, marginX + 460, y);
      y += 13;
    }
    y += 8;
  }

  if (evaluation.bilan) {
    if (y > 700) {
      doc.addPage();
      y = 56;
    }
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Bilan / commentaires / pistes de travail", marginX, y);
    y += 16;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(evaluation.bilan, 500);
    doc.text(lines, marginX, y);
    y += lines.length * 12 + 10;
  }

  const pistes = [evaluation.piste1, evaluation.piste2, evaluation.piste3].filter(Boolean);
  if (pistes.length > 0) {
    if (y > 720) {
      doc.addPage();
      y = 56;
    }
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Points prioritaires à travailler", marginX, y);
    y += 16;
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    pistes.forEach((p, i) => {
      doc.text(`Piste ${i + 1} : ${p}`, marginX, y);
      y += 13;
    });
  }

  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text("Document généré automatiquement par ArbitreClub Basket.", marginX, 820);

  doc.save(`evaluation-${evaluation.refereeName.replace(/\s+/g, "-")}-${evaluation.matchDate.slice(0, 10)}.pdf`);
}
