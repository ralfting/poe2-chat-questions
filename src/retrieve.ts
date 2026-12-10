import * as lancedb from "@lancedb/lancedb";
import { embed, EmbedKind } from "./utils/embed.ts";
import { DB_DIR, TABLE_NAME } from "./utils/store.ts";

export type Hit = {
  id: string;
  text: string;
  chunk_type: string;
  source: string;
  _distance: number;
};

export async function retrieve(query: string, topK = 4): Promise<Hit[]> {
  const [queryVector] = await embed([query], EmbedKind.query);

  const db = await lancedb.connect(DB_DIR);
  const table = await db.openTable(TABLE_NAME);

  return (await table
    .vectorSearch(queryVector)
    .distanceType("cosine")
    .limit(topK)
    .toArray()) as Hit[];
}
