// Share images for lessons: the lesson's cover rendered to a 1200×630 PNG at build time.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getLessons, lessonParts, type Lesson } from '../../../../lib';

const coverFile = (l: Lesson) => {
  if (!l.filePath) return undefined;
  const dir = dirname(l.filePath);
  const name = readdirSync(dir).find((f) => /^cover\.(svg|png|jpe?g|webp)$/i.test(f));
  return name ? join(dir, name) : undefined;
};

export async function getStaticPaths() {
  const lessons = await getLessons();
  return lessons.filter((l) => coverFile(l)).map((lesson) => {
    const { course, slug } = lessonParts(lesson);
    return { params: { course, lesson: slug }, props: { lesson } };
  });
}

export const GET: APIRoute = async ({ props }) => {
  const png = await sharp(readFileSync(coverFile(props.lesson as Lesson)!), { density: 144 })
    .resize(1200, 630, { fit: 'cover', position: 'left' }).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
