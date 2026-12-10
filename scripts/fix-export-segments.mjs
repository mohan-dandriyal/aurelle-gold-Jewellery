// Post-build fix for `next build` static exports produced on Windows.
//
// Next writes per-segment prefetch files as `__next.<a>.<b>.txt`, converting
// "/" to "." in the segment path. On Windows the path it converts uses "\",
// so the files land in nested folders (e.g. `__next.rings/__PAGE__.txt`) and
// the client's prefetch requests 404. This script flattens those folders to
// the expected filenames. On macOS/Linux builds it finds nothing and is a no-op.
import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = join(process.cwd(), "out");
if (!existsSync(OUT)) {
  console.log("fix-export-segments: no out/ directory, skipping");
  process.exit(0);
}

let moved = 0;

function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? filesUnder(join(dir, d.name)) : [join(dir, d.name)],
  );
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of filesUnder(full)) {
        const flat = join(dir, entry.name + "." + relative(full, file).split(sep).join("."));
        renameSync(file, flat);
        moved++;
      }
      rmSync(full, { recursive: true, force: true });
    } else {
      walk(full);
    }
  }
}

walk(OUT);
console.log(`fix-export-segments: flattened ${moved} segment file(s)`);

