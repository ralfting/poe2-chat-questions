import * as lancedb from "@lancedb/lancedb";
import { embed, EmbedKind } from "./utils/embed.ts";
import { DB_DIR, TABLE_NAME } from "./utils/store.ts";

const TOP_K = 4;

const query = process.argv.slice(2).join(" ");
if (!query) {
  console.error('Uso: npm run search -- "sua pergunta"');
  process.exit(1);
}

const [queryVector] = await embed([query], EmbedKind.query);

const db = await lancedb.connect(DB_DIR);
const table = await db.openTable(TABLE_NAME);

const hits = await table
  .vectorSearch(queryVector)
  .distanceType("cosine")
  .limit(TOP_K)
  .toArray();

console.log(`Pergunta: ${query}\n`);
for (const hit of hits) {
  console.log(
    `${hit._distance.toFixed(3)}  ${hit.chunk_type.padEnd(8)}  ${hit.id}`,
  );
}
console.log(`\n--- melhor resultado ---\n${hits[0].text}`);
