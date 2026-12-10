import { readFile } from "node:fs/promises";
import { join } from "node:path";
import manifest from "@/assets/images/image-manifest.json";

export const dynamic = "force-static";
export const dynamicParams = false;

const imagePaths = new Set(manifest.images.map(({ path }) => path));

export function generateStaticParams() {
  return manifest.images.map(({ path }) => {
    const [, , group, filename] = path.split("/");
    return { group, filename };
  });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ group: string; filename: string }> },
) {
  const { group, filename } = await params;
  const imagePath = `/images/${group}/${filename}`;

  if (!imagePaths.has(imagePath)) return new Response(null, { status: 404 });

  const bytes = await readFile(join(process.cwd(), "assets", imagePath));
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": "image/webp" },
  });
}
