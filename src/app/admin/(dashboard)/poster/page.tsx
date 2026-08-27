"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfirmDeleteDialog } from "@/components/admin/ConfirmDeleteDialog";
import type { Poster } from "@/data/types";

type FormValues = Omit<Poster, "id">;

const EMPTY_VALUES: FormValues = { title: "", image: "", alt: "", caption: "" };

export default function AdminPosterPage() {
  const [items, setItems] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Poster | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Poster | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/content/posters");
    setItems(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setEditing(null);
    setValues(EMPTY_VALUES);
    setFormOpen(true);
  }

  function openEdit(item: Poster) {
    setEditing(item);
    setValues({
      title: item.title,
      image: item.image,
      alt: item.alt,
      caption: item.caption ?? "",
    });
    setFormOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) {
        await fetch(`/api/content/posters/${editing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } else {
        await fetch("/api/content/posters", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      }
      setFormOpen(false);
      await load();
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(id: number) {
    await fetch(`/api/content/posters/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">Poster</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Kelola poster yang tampil di modal 3D otomatis.
          </p>
        </div>
        <Button onClick={openCreate} className="gap-1.5">
          <Plus className="size-4" />
          Tambah Poster
        </Button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Memuat...
          </div>
        ) : items.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-soft">Belum ada poster.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-ink-soft">
              <tr>
                <th className="px-5 py-3 font-semibold">Judul</th>
                <th className="px-5 py-3 font-semibold">Keterangan</th>
                <th className="px-5 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-border">
                  <td className="max-w-xs truncate px-5 py-3 font-medium text-navy-900">
                    {item.title}
                  </td>
                  <td className="max-w-sm truncate px-5 py-3 text-ink-soft">
                    {item.caption}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1.5">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(item)} aria-label="Edit">
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => setDeleteTarget(item)}
                        aria-label="Hapus"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-w-lg rounded-2xl bg-white p-6">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Poster" : "Tambah Poster"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-title">Judul</Label>
              <Input
                id="p-title"
                value={values.title}
                onChange={(e) => setValues((p) => ({ ...p, title: e.target.value }))}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-image">Path Gambar</Label>
              <Input
                id="p-image"
                value={values.image}
                onChange={(e) => setValues((p) => ({ ...p, image: e.target.value }))}
                placeholder="/images/poster/nama-file.jpg"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-alt">Teks Alt</Label>
              <Input
                id="p-alt"
                value={values.alt}
                onChange={(e) => setValues((p) => ({ ...p, alt: e.target.value }))}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="p-caption">Keterangan</Label>
              <Textarea
                id="p-caption"
                rows={2}
                value={values.caption}
                onChange={(e) => setValues((p) => ({ ...p, caption: e.target.value }))}
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={isSubmitting} className="gap-2">
                {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                Simpan
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDeleteDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`Hapus poster "${deleteTarget?.title}"?`}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget.id)}
      />
    </div>
  );
}
