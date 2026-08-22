"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function validate(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};

  if (!values.name.trim()) {
    errors.name = "Nama wajib diisi.";
  } else if (values.name.trim().length < 3) {
    errors.name = "Nama minimal 3 karakter.";
  }

  if (!values.email.trim()) {
    errors.email = "Email wajib diisi.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Format email tidak valid.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Nomor telepon wajib diisi.";
  } else if (!/^[0-9+\-\s]{8,15}$/.test(values.phone.trim())) {
    errors.phone = "Format nomor telepon tidak valid.";
  }

  if (!values.message.trim()) {
    errors.message = "Pesan wajib diisi.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Pesan minimal 10 karakter.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-leaf-100 bg-leaf-100/40 px-6 py-12 text-center">
        <CheckCircle2 className="size-10 text-leaf-600" />
        <p className="font-display text-xl font-semibold text-navy-900">
          Pesan Terkirim!
        </p>
        <p className="max-w-sm text-sm leading-6 text-ink-soft">
          Terima kasih, {values.name.split(" ")[0]}. Tim kami akan segera
          menghubungi Anda kembali.
        </p>
        <Button
          variant="outline-navy"
          size="sm"
          className="mt-2"
          onClick={() => {
            setValues(INITIAL_VALUES);
            setSubmitted(false);
          }}
        >
          Kirim Pesan Lain
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Nama</Label>
        <Input
          id="name"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Nama lengkap Anda"
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="text-xs font-medium text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="nama@email.com"
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-xs font-medium text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Nomor Telepon</Label>
          <Input
            id="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="08xx-xxxx-xxxx"
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-destructive">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">Pesan</Label>
        <Textarea
          id="message"
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tulis pertanyaan atau masukan Anda..."
          rows={6}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-xs font-medium text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 w-full gap-2 sm:w-fit"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send className="size-4" />
            Kirim Pesan
          </>
        )}
      </Button>
    </form>
  );
}
