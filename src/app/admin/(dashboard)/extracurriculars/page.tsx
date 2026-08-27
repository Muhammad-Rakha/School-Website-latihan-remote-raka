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
import type { Extracurricular } from "@/data/types";

type FormValues = Omit<Extracurricular, "id">;

const EMPTY_VALUES: FormValues = { name: "", icon: "Compass", description: "", schedule: "" };

const ICON_CHOICES = [
  "Compass",
  "Flag",
  "HeartPulse",
  "CircleDot",
  "Trophy",
  "Volleyball",
  "Music",
  "Languages",
];

export default function AdminExtracurricularsPage() {
  const [items, setItems] = useState<Extracurricular[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Extracurricular | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Extracurricular | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/content/extracurriculars");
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

  function openEdit(item: Extracurricular) {
    setEditing(item);
    setValues({
      name: item.name,
      icon: item.icon,
      description: item.description,
      schedule: item.schedule,
    });
    setFormOpen(true);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editing) {
        await fetch(`/api/content/extracurriculars/${editing.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } else {
        await fetch("/api/content/extracurriculars", {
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
    await fetch(`/api/content/extracurriculars/${id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-900">Ekstrakurikuler</h1>
          <p className="mt-1 text-sm text-ink-soft">Kelola daftar ekstrakurikuler sekolah.</p>
        </div>
        <Button onClick={openCreate} className="gap-1.5">
          <Plus className="size-4" />
          Tambah Ekskul
        </Button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-16 text-ink-soft">
            <Loader2 className="size-5 animate-spin" />
            Memuat...
          </div>
        ) : items.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink-soft">Belum ada ekstrakurikuler.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-ink-soft">
              <tr>
                <th className="px-5 py-3 font-semibold">Nama</th>
                <th className="px-5 py-3 font-semibold">Jadwal</th>
                <th className="px-5 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-t border-border">
                  <td className="px-5 py-3 font-medium text-navy-900">{item.name}</td>
                  <td className="px-5 py-3 text-ink-soft">{item.schedule}</td>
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
            <DialogTitle>{editing ? "Edit Ekstrakurikuler" : "Tambah Ekstrakurikuler"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ex-name">Nama</Label>
              <Input
                id="ex-name"
                value={values.name}
                onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ex-icon">Ikon</Label>
              <select
                id="ex-icon"
                value={values.icon}
                onChange={(e) => setValues((p) => ({ ...p, icon: e.target.value }))}
                className="h-11 rounded-lg border border-input bg-white px-4 text-sm shadow-sm outline-none focus-visible:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/30"
              >
                {ICON_CHOICES.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ex-schedule">Jadwal</Label>
              <Input
                id="ex-schedule"
                value={values.schedule}
                onChange={(e) => setValues((p) => ({ ...p, schedule: e.target.value }))}
                placeholder="Jumat, 14.00–16.00"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="ex-desc">Deskripsi</Label>
              <Textarea
                id="ex-desc"
                rows={2}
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
        title={`Hapus "${deleteTarget?.name}"?`}
        onConfirm={() => deleteTarget && handleDelete(deleteTarget.id)}
      />
    </div>
  );
}
