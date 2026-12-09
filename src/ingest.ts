import matter from "gray-matter";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const DATA_DIR = "data";

type DocMeta = {
  doc: string;
  title: string;
  topic: string;
  source: string;
  source_updated: string;
};

type LoadedDoc = { meta: DocMeta; content: string };

async function loadDocs(dir: string): Promise<LoadedDoc[]> {
  const files = (await readdir(dir)).filter((file) => file.endsWith(".md"));

  return Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const doc = path.basename(file, ".md");

      return {
        meta: {
          doc,
          title: String(data.title ?? ""),
          topic: String(data.topic ?? ""),
          source: String(data.source ?? ""),
          source_updated: String(data.source_updated ?? ""),
        },
        content,
      };
    }),
  );
}

const docs = await loadDocs(DATA_DIR);
for (const doc of docs) {
  console.log(doc.meta);
  console.log(doc.content.slice(0, 120), "...\n");
}
