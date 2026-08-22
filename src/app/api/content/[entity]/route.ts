import { NextResponse } from "next/server";

import { readCollection, writeCollection, getNextId } from "@/lib/database";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { CONTENT_REGISTRY, isValidEntity } from "@/lib/contentRegistry";

type Item = Record<string, unknown> & { id: number };

interface RouteParams {
  params: Promise<{ entity: string }>;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { entity } = await params;
  if (!isValidEntity(entity)) {
    return NextResponse.json({ error: "Koleksi tidak dikenal." }, { status: 404 });
  }

  const seed = CONTENT_REGISTRY[entity].seed as unknown as Item[];
  const items = await readCollection<Item>(entity, seed);
  return NextResponse.json(items);
}

export async function POST(request: Request, { params }: RouteParams) {
  const { entity } = await params;
  if (!isValidEntity(entity)) {
    return NextResponse.json({ error: "Koleksi tidak dikenal." }, { status: 404 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as Omit<Item, "id"> | null;
  if (!body) {
    return NextResponse.json({ error: "Data tidak valid." }, { status: 400 });
  }

  const seed = CONTENT_REGISTRY[entity].seed as unknown as Item[];
  const items = await readCollection<Item>(entity, seed);
  const id = getNextId(items);
  const newItem: Item = { ...body, id };
  const next = [...items, newItem];
  await writeCollection(entity, next);

  return NextResponse.json(newItem, { status: 201 });
}
