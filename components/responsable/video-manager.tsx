"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Film, Plus, Trash2 } from "lucide-react";
import { ThemeVideo } from "@/lib/types";
import { themes } from "@/lib/data/themes";
import { createThemeVideo, deleteThemeVideo } from "@/lib/actions";
import { getVideoEmbedUrl } from "@/lib/video-embed";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SelectNative } from "@/components/ui/select-native";
import { Card, CardContent } from "@/components/ui/card";

export function VideoManager({ videos }: { videos: ThemeVideo[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showForm, setShowForm] = useState(false);
  const [themeSlug, setThemeSlug] = useState(themes[0]?.slug ?? "");
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  function resetForm() {
    setThemeSlug(themes[0]?.slug ?? "");
    setUrl("");
    setTitle("");
    setDescription("");
    setError(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!url.trim() || !getVideoEmbedUrl(url)) {
      setError("Le lien doit être une URL YouTube (youtube.com/watch?v=..., youtu.be/...) ou Vimeo (vimeo.com/...) valide.");
      return;
    }
    if (!title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }

    startTransition(async () => {
      const result = await createThemeVideo({ themeSlug, url: url.trim(), title: title.trim(), description });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      resetForm();
      setShowForm(false);
      router.refresh();
    });
  }

  function handleDelete(video: ThemeVideo) {
    if (!video.id) return;
    if (!window.confirm(`Supprimer la vidéo "${video.title}" ?`)) return;
    setDeletingId(video.id);
    startTransition(async () => {
      await deleteThemeVideo(video.id!);
      setDeletingId(null);
      router.refresh();
    });
  }

  function themeTitle(slug: string) {
    return themes.find((t) => t.slug === slug)?.shortTitle ?? slug;
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Film className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-secondary">Vidéos des modules de formation</h3>
          </div>
          <Button
            type="button"
            size="sm"
            variant={showForm ? "outline" : "default"}
            onClick={() => {
              if (showForm) resetForm();
              setShowForm((s) => !s);
            }}
          >
            {showForm ? "Annuler" : (
              <>
                <Plus className="h-4 w-4" /> Ajouter une vidéo
              </>
            )}
          </Button>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Collez un lien YouTube ou Vimeo classique (celui de la barre d&apos;adresse ou du bouton
          &quot;Partager&quot;) : la vidéo s&apos;affiche automatiquement, intégrée, dans le module de
          formation choisi.
        </p>

        {showForm && (
          <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border p-5 mb-6 bg-surface">
            <div>
              <Label htmlFor="video-theme">Thème concerné</Label>
              <SelectNative id="video-theme" value={themeSlug} onChange={(e) => setThemeSlug(e.target.value)} className="mt-1">
                {themes.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    Thème {t.number} — {t.shortTitle}
                  </option>
                ))}
              </SelectNative>
            </div>
            <div>
              <Label htmlFor="video-url">Lien YouTube ou Vimeo</Label>
              <Input
                id="video-url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="video-title">Titre</Label>
              <Input id="video-title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="video-description">Description (optionnelle)</Label>
              <Textarea
                id="video-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="mt-1"
              />
            </div>
            {error && <p className="text-sm text-danger">{error}</p>}
            <div className="flex justify-end">
              <Button type="submit" disabled={isPending}>
                {isPending ? "Enregistrement..." : "Ajouter la vidéo"}
              </Button>
            </div>
          </form>
        )}

        {videos.length === 0 ? (
          <p className="text-slate-500 text-sm rounded-xl border border-dashed border-border p-6 text-center">
            Aucune vidéo ajoutée pour le moment.
          </p>
        ) : (
          <div className="space-y-3">
            {videos.map((v) => (
              <div key={v.id} className="rounded-xl border border-border p-4 flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[200px]">
                  <p className="font-semibold text-secondary text-sm">
                    {v.title} <span className="text-slate-400 font-normal">— {themeTitle(v.themeSlug ?? "")}</span>
                  </p>
                  <p className="text-xs text-slate-500 truncate max-w-md">{v.url}</p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={isPending && deletingId === v.id}
                  onClick={() => handleDelete(v)}
                >
                  <Trash2 className="h-3.5 w-3.5 text-danger" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
