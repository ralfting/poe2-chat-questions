import matter from "gray-matter";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import ollama from "ollama";
import * as lancedb from "@lancedb/lancedb";

const DATA_DIR = "data";

type DocMeta = {
  doc: string;
  title: string;
  topic: string;
  source: string;
  source_updated: string;
};

type LoadedDoc = { meta: DocMeta; content: string };

const SPLIT_PER_BULLET = new Set(["Quick Answers", "Related Terms"]);
const SKIP = new Set(["Source and Scope"]);

type Chunk = DocMeta & {
  id: string;
  text: string;
  section_path: string;
  chunk_type: "section" | "qa" | "glossary";
};

enum EmbedKind {
  document = "document",
  query = "query",
}
const EMBED_MODEL = "nomic-embed-text";
const DB_DIR = "vectordb";
const TABLE_NAME = "poe2";

async function embed(texts: string[], kind: EmbedKind): Promise<number[][]> {
  const input = texts.map((text) => `search_${kind}: ${text}`);
  const { embeddings } = await ollama.embed({
    model: EMBED_MODEL,
    input,
  });

  return embeddings;
}

// REGEX patterns
// Corta o markdown antes de cada heading (#, ## ou ###), mantendo o heading no bloco
const BEFORE_HEADING = /^(?=#{1,3} )/m;

// Primeira linha do bloco: grupo 1 = marcadores (#, ##, ###), grupo 2 = texto do título
const HEADING_LINE = /^(#{1,3}) (.+)\n/;

// Cada linha de lista "- item": grupo 1 = texto do item
const BULLET_ITEM = /^- (.+)$/gm;

// Sequências de caracteres que não são letra minúscula nem dígito (viram "-" no slug)
const NON_SLUG_CHARS = /[^a-z0-9]+/g;

// Hífens sobrando no começo ou no fim do slug
const EDGE_HYPHENS = /^-|-$/g;

const slug = (s: string) =>
  s.toLowerCase().replace(NON_SLUG_CHARS, "-").replace(EDGE_HYPHENS, "");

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

function chunkDoc({ meta, content }: LoadedDoc): Chunk[] {
  const chunks: Chunk[] = [];
  let headings: string[] = [];

  for (const block of content.split(BEFORE_HEADING)) {
    const match = block.match(HEADING_LINE);
    if (!match) continue;

    const level = match[1].length;
    const heading = match[2].trim();
    headings = [...headings.slice(0, level - 1), heading];

    const body = block.slice(match[0].length).trim();
    if (!body || SKIP.has(heading)) continue;

    const crumb = headings.join(" > ");
    const id = `${meta.doc}#${headings.map(slug).join("/")}`;

    if (SPLIT_PER_BULLET.has(heading)) {
      const items = [...body.matchAll(BULLET_ITEM)].map((m) => m[1]);
      items.forEach((item, i) =>
        chunks.push({
          ...meta,
          id: `${id}/${i}`,
          text: `${crumb}\n\n${item}`,
          section_path: crumb,
          chunk_type: heading === "Quick Answers" ? "qa" : "glossary",
        }),
      );

      continue;
    }
    chunks.push({
      ...meta,
      id,
      text: `${crumb}\n\n${body}`,
      section_path: crumb,
      chunk_type: "section",
    });
  }

  return chunks;
}

const docs = await loadDocs(DATA_DIR);
const chunks = docs.flatMap(chunkDoc);

const vectors = await embed(
  chunks.map((c) => c.text),
  EmbedKind.document,
);

const rows = chunks.map((chunk, idx) => ({
  ...chunk,
  vector: vectors[idx],
}));

const db = await lancedb.connect(DB_DIR);
const table = await db.createTable(TABLE_NAME, rows, { mode: "overwrite" });

await table.createIndex("text", {
  config: lancedb.Index.fts(),
});

console.log(
  `${await table.countRows()} linhas gravadas em ${DB_DIR}/${TABLE_NAME}`,
);
