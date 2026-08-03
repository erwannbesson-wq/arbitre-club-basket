import type { Metadata } from "next";
import {
  isResponsable,
  getResponsableOverview,
  getAllStandaloneQuizzesAdmin,
  getAllThemeVideosAdmin,
  getAllCourseImagesAdmin,
  getFormationPublished,
} from "@/lib/actions";
import { ResponsableLoginForm } from "@/components/responsable/responsable-login-form";
import { ResponsableOverview } from "@/components/responsable/responsable-overview";

export const metadata: Metadata = {
  title: "Espace responsable",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ResponsablePage() {
  const authorized = await isResponsable();
  const data = authorized ? await getResponsableOverview() : null;
  const quizzes = authorized ? await getAllStandaloneQuizzesAdmin() : [];
  const videos = authorized ? await getAllThemeVideosAdmin() : [];
  const images = authorized ? await getAllCourseImagesAdmin() : [];
  const formationPublished = authorized ? await getFormationPublished() : true;

  return (
    <div className="container-page py-16">
      <div className="max-w-2xl mb-10">
        <span className="text-primary font-bold text-sm uppercase tracking-wide">Club</span>
        <h1 className="text-4xl font-black text-secondary mt-2 mb-4">Espace responsable</h1>
        <p className="text-slate-600 leading-relaxed">
          Vue d'ensemble de la progression de tous les arbitres du club et outil de création de comptes
          arbitres.
        </p>
      </div>

      {authorized && data ? (
        <ResponsableOverview
          data={data}
          quizzes={quizzes}
          videos={videos}
          images={images}
          formationPublished={formationPublished}
        />
      ) : (
        <ResponsableLoginForm />
      )}
    </div>
  );
}
