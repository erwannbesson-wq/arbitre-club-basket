"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ImageIcon, UploadCloud, Trash2 } from "lucide-react";
import { CourseImage } from "@/lib/types";
import { themes } from "@/lib/data/themes";
import { uploadCourseImage, deleteCourseImage } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { Card, CardContent } from "@/components/ui/card";

export function ImageManager({ images }: { images: CourseImage[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [showForm, setShowForm] = useState(false);
  const [themeSlug, setThemeSlug] = useState(themes[0]?.slug ?? "");
  const [chapterId, setChapterId] = useState(themes[0]?.chapters[0]?.id ?? "");
  const [caption, setCaption] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentTheme = themes.find((t) => t.slug === themeSlug) ?? themes[0];

  function handleThemeChange(slug: string) {
    setThemeSlug(slug);
    const t = themes.find((th) => th.slug === slug);
    setChapterId(t?.chapters[0]?.id ?? "");
  }

  function resetForm() {
    setThemeSlug(themes[0]?.slug ?? "");
    setChapterId(themes[0]?.chapters[0]?.id ?? "");
    setCaption("");
    setFileName(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const file = inputRef.current?.files?.[0];
    if (!file) {
      setError("Sélectionnez une image d'abord.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError("Image trop lourde (4 Mo maximum). Compressez-la puis réessayez.");
      return;
    }

    const formData = new FormData();
    formData.append("themeSlug", themeSlug);
    formData.append("chapterId", chapterId);
    formData.append("caption", caption);
    formData.append("file", file);

    startTransition(async () => {
      const result = await uploadCourseImage(formData);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      resetForm();
      setShowForm(false);
      router.refresh();
    });
  }

  function handleDelete(image: CourseImage) {
    if (!image.id) return;
    if (!window.confirm("Supprimer cette image du chapitre ?")) return;
    setDeletingId(image.id);
    startTransition(async () => {
      await deleteCourseImage(image.id!);
      setDeletingId(null);
      router.refresh();
    });
  }

  function chapterTitle(slug: string, chapId: string) {
    const t = themes.find((th) => th.slug === slug);
    return t?.chapters.find((c) => c.id === chapId)?.title ?? chapId;
  }
  function themeShortTitle(slug: string) {
    return themes.find((t) => t.slug === slug)?.shortTitle ?? slug;
  }

  const grouped = useMemo(() => {
    const map = new Map<string, CourseImage[]>();
    for (const img of images) {
      const key = `${img.themeSlug}::${img.chapterId}`;
      const arr = map.get(key) ?? [];
      arr.push(img);
      map.set(key, arr);
    }
    return map;
  }, [images]);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-secondary">Images dans les chapitres</h3>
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
                <UploadCloud className="h-4 w-4" /> Envoyer une image
              </>
            )}
          </Button>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Envoyez une photo, un schéma ou une capture d&apos;écran (4 Mo maximum) : elle s&apos;affiche
          automatiquement dans le chapitre exact que vous choisissez, sur la page du module concerné.
        </p>

        {showForm && (
          <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border p-5 mb-6 bg-surface">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="image-theme">Thème</Label>
                <SelectNative id="image-theme" value={themeSlug} onChange={(e) => handleThemeChange(e.target.value)} className="mt-1">
                  {themes.map((t) => (
                    <option key={t.slug} value={t.slug}>
                      Thème {t.number} — {t.shortTitle}
                    </option>
                  ))}
                </SelectNative>
              </div>
              <div>
                <Label htmlFor="image-chapter">Chapitre</Label>
                <SelectNative id="image-chapter" value={chapterId} onChange={(e) => setChapterId(e.target.value)} className="mt-1">
                  {currentTheme?.chapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </SelectNative>
              </div>
            </div>
            <div>
              <Label htmlFor="image-file">Image (JPEG, PNG, WebP — 4 Mo max.)</Label>
              <input
                ref={inputRef}
                id="image-file"
                type="file"
                accept="image/*"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                className="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-orange-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary hover:file:bg-orange-100"
              />
              {fileName && <p className="text-xs text-slate-500 mt-1">Fichier sélectionné : {fileName}</p>}
            </div>
            <div>
              <Label htmlFor="image-caption">Légende (optionnelle)</Label>
              <Input id="image-caption" value={caption} onChange={(e) => setCaption(e.target.value)} className="mt-1" />
            </div>
            {error && <p className="text-sm text-danger">{error}</p>}
            <div className="flex justify-end">
              <Button type="submit" disabled={isPending}>
                {isPending ? "Envoi en cours..." : "Envoyer l'image"}
              </Button>
            </div>
          </form>
        )}

        {images.length === 0 ? (
          <p className="text-slate-500 text-sm rounded-xl border border-dashed border-border p-6 text-center">
            Aucune image envoyée pour le moment.
          </p>
        ) : (
          <div className="space-y-5">
            {Array.from(grouped.entries()).map(([key, imgs]) => {
              const [slug, chapId] = key.split("::");
              return (
                <div key={key}>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                    {themeShortTitle(slug)} — {chapterTitle(slug, chapId)}
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {imgs.map((img) => (
                      <div key={img.id} className="rounded-xl border border-border overflow-hidden bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img.url} alt={img.caption || "Image du cours"} className="w-full h-28 object-cover" />
                        <div className="p-2 flex items-center justify-between gap-2">
                          <p className="text-xs text-slate-500 truncate">{img.caption || "—"}</p>
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={isPending && deletingId === img.id}
                            onClick={() => handleDelete(img)}
                          >
                            <Trash2 className="h-3.5 w-3.5 text-danger" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
