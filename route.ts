import { NextResponse } from "next/server";

import { readCollection, writeCollection } from "@/lib/database";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { CONTENT_REGISTRY, isValidEntity } from "@/lib/contentRegistry";

type Item = Record<string, unknown> & { id: number };

interface RouteParams {
  params: Promise<{ entity: string; id: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { entity, id } = await params;
  if (!isValidEntity(entity)) {
    return NextResponse.json({ error: "Koleksi tidak dikenal." }, { status: 404 });
  }

  const numId = Number(id);
  const seed = CONTENT_REGISTRY[entity].seed as unknown as Item[];
  const items = await readCollection<Item>(entity, seed);
  const item = items.find((i) => i.id === numId);

  if (!item) {
    return NextResponse.json({ error: "Data tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(item);
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { entity, id } = await params;
  if (!isValidEntity(entity)) {
    return NextResponse.json({ error: "Koleksi tidak dikenal." }, { status: 404 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const numId = Number(id);
  const body = (await request.json().catch(() => null)) as Partial<Item> | null;
  if (!body) {
    return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  }

  const seed = CONTENT_REGISTRY[entity].seed as unknown as Item[];
  const items = await readCollection<Item>(entity, seed);
  if (!items.some((item) => item.id === numId)) {
    return NextResponse.json({ error: "Data tidak ditemukan." }, { status: 404 });
  }

  const next = items.map((item) =>
    item.id === numId ? { ...item, ...body, id: numId } : item
  );
  await writeCollection(entity, next);

  return NextResponse.json(next.find((item) => item.id === numId));
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { entity, id } = await params;
  if (!isValidEntity(entity)) {
    return NextResponse.json({ error: "Koleksi tidak dikenal." }, { status: 404 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const numId = Number(id);
  const seed = CONTENT_REGISTRY[entity].seed as unknown as Item[];
  const items = await readCollection<Item>(entity, seed);
  const next = items.filter((item) => item.id !== numId);

  if (next.length === items.length) {
    return NextResponse.json({ error: "Data tidak ditemukan." }, { status: 404 });
  }

  await writeCollection(entity, next);
  return NextResponse.json({ ok: true });
}
