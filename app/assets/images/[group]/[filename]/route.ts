import { readFile } from "node:fs/promises";
import { join } from "node:path";
import manifest from "@/public/assets/images/image-manifest.json";

export const dynamic = "force-static";
export const dynamicParams = false;

const sourceImages = new Set(
  manifest.images.filter((image) => image.storage === "source").map((image) => image.path),
);

export function generateStaticParams() {
  return Array.from(sourceImages, (path) => {
    const [, , , group, filename] = path.split("/");
    return { group, filename };
  });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ group: string; filename: string }> },
) {
  const { group, filename } = await params;
  const path = `/assets/images/${group}/${filename}`;
  if (!sourceImages.has(path)) return new Response(null, { status: 404 });

  const bytes = await readFile(join(process.cwd(), "source", path));
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/webp" },
  });
}
