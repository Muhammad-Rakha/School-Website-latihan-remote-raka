import { achievements } from "@/data/achievements";
import { announcements } from "@/data/announcements";
import { extracurriculars } from "@/data/extracurriculars ";
import { galleryImages } from "@/data/gallery";
import { news } from "@/data/news";
import { posters } from "@/data/posters";

export const CONTENT_REGISTRY = {
  posters: { seed: posters },
  news: { seed: news },
  announcements: { seed: announcements },
  achievements: { seed: achievements },
  extracurriculars: { seed: extracurriculars },
  gallery: { seed: galleryImages },
} as const;

export type ContentEntity = keyof typeof CONTENT_REGISTRY;

export function isValidEntity(entity: string): entity is ContentEntity {
  return Object.prototype.hasOwnProperty.call(CONTENT_REGISTRY, entity);
}
