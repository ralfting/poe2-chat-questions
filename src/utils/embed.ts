import ollama from "ollama";

const EMBED_MODEL = "nomic-embed-text";

export enum EmbedKind {
  document = "document",
  query = "query",
}

export async function embed(
  texts: string[],
  kind: EmbedKind,
): Promise<number[][]> {
  const input = texts.map((text) => `search_${kind}: ${text}`);
  const { embeddings } = await ollama.embed({
    model: EMBED_MODEL,
    input,
  });

  return embeddings;
}
