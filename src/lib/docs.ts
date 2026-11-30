import fs from "node:fs";
import path from "node:path";
import { education, experience } from "@/data/content";

const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function listFolderImages(folderWebPath: string): string[] {
  const rel = folderWebPath.replace(/^\/+/, "");
  const abs = path.join(process.cwd(), "public", rel);
  try {
    const entries = fs.readdirSync(abs, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTS.has(ext)) return false;
        return fs.statSync(path.join(abs, entry.name)).size > 0;
      })
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
      .map((name) => `${folderWebPath}/${name}`);
  } catch {
    return [];
  }
}

export type DocsMap = Record<string, string[]>;

export function getResolvedDocs(): DocsMap {
  const map: DocsMap = {};
  for (const exp of experience) {
    for (const item of exp.gallery ?? []) {
      map[item.folder] = listFolderImages(item.folder);
    }
  }
  for (const item of education.gallery) {
    map[item.folder] = listFolderImages(item.folder);
  }
  return map;
}
