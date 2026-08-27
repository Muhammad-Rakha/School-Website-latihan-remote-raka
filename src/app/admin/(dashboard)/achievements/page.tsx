"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ConfirmDeleteDialog } from "@/components/admin/ConfirmDeleteDialog";
import { formatDate } from "@/lib/utils";
import type { Achievement } from "@/data/types";

type FormValues = Omit<Achievement, "id">;

const LEVELS: Achievement["level"][] = ["Sekolah", "Kecamatan", "Kabupaten", "Provinsi", "Nasional"];

const EMPTY_VALUES: FormValues = {
  title: "",
  date: new Date().toISOString().slice(0, 10),
  category: "",
  description: "",
  image: "/images/achievements/placeholder.jpg",
  level: "Sekolah",
};

export default function AdminAchievementsPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Achievement | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/content/achievements");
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

  function openEdit(item: Achievement) {
    setEditing(item);
    setValues({
      title: item.title,
      date: item.date,
      category: item.category,
      description: item.description,
      image: item.image,
      level: item.level,
    });
    setFormOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) {
        await fetch(`/api/content/achievements/${editing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } else {
        await fetch("/api/content/achievements", {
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
    await fetch(`/api/content/achievements/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">Prestasi</h1>
          <p className="mt-1 text-sm text-ink-soft">Kelola daftar prestasi sekolah.</p>
        </div>
        <Button onClick={openCreate} className="gap-1.5">
          <Plus className="size-4" />
          Tambah Prestasi
        </Button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Memuat...
          </div>
        ) : items.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-soft">Belum ada prestasi.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-ink-soft">
              <tr>
                <th className="px-5 py-3 font-semibold">Judul</th>
                <th className="px-5 py-3 font-semibold">Tingkat</th>
                <th className="px-5 py-3 font-semibold">Tanggal</th>
                <th className="px-5 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-border">
                  <td className="max-w-xs truncate px-5 py-3 font-medium text-navy-900">
                    {item.title}
                  </td>
                  <td className="px-5 py-3">
                    <Badge variant="outline">{item.level}</Badge>
                  </td>
                  <td className="px-5 py-3 text-ink-soft">{formatDate(item.date)}</td>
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
            <DialogTitle>{editing ? "Edit Prestasi" : "Tambah Prestasi"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-title">Judul</Label>
              <Input
                id="ac-title"
                value={values.title}
                onChange={(e) => setValues((p) => ({ ...p, title: e.target.value }))}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ac-category">Kategori</Label>
                <Input
                  id="ac-category"
                  value={values.category}
                  onChange={(e) => setValues((p) => ({ ...p, category: e.target.value }))}
                  placeholder="Akademik, Olahraga, dll."
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ac-level">Tingkat</Label>
                <Select
                  value={values.level}
                  onValueChange={(v) => setValues((p) => ({ ...p, level: v as Achievement["level"] }))}
                >
                  <SelectTrigger id="ac-level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-date">Tanggal</Label>
              <Input
                id="ac-date"
                type="date"
                value={values.date}
                onChange={(e) => setValues((p) => ({ ...p, date: e.target.value }))}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ac-desc">Deskripsi</Label>
              <Textarea
                id="ac-desc"
                rows={3}
                value={values.description}
                onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
                required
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
        title={`Hapus "${deleteTarget?.title}"?`}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget.id)}
      />
    </div>
  );
}
