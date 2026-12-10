# Building a Local RAG from Scratch: What I Learned Making a Path of Exile 2 Q&A Bot

A study project. It takes a markdown guide on the Shock mechanic in *Path of Exile 2* and builds a semantic search pipeline that answers questions about it. Everything runs locally, with no paid APIs.

**Stack:** TypeScript (`tsx`), [Ollama](https://ollama.com) (`nomic-embed-text` for embeddings, `llama3.2:3b` for chat), [LanceDB](https://lancedb.com) as an embedded vector database, and `gray-matter` for frontmatter.

## How it works

1. **Load:** read every `.md` file in `data/` and parse its YAML frontmatter.
2. **Chunk:** split by headings. Each "Quick Answers" and "Related Terms" bullet becomes its own chunk. The guide produces 22 chunks.
3. **Embed:** turn each chunk into a 768-dimension vector with `nomic-embed-text`.
4. **Store:** write the chunks and vectors to a LanceDB table, with a full-text (BM25) index on the text.
5. **Retrieve:** embed the question and get the 4 closest chunks by cosine distance.
6. **Answer:** put the retrieved chunks into the system prompt. The model answers only from that context, cites sources like `[1]`, and replies "I don't know" when the context does not cover the question.

## Run it

You need [Node.js](https://nodejs.org) and a running Ollama.

```bash
ollama pull nomic-embed-text
ollama pull llama3.2:3b
npm install

npm run ingest                              # build the vector table in vectordb/
npm run search -- "does shock stack?"       # show the closest chunks and their distances
npm run dev -- "does shock stack?"          # answer the question with retrieved context
```

## Project structure

```
data/shock-guide.md     source guide (markdown with frontmatter)
src/ingest.ts           load, chunk, embed and store
src/search.ts           print the closest chunks for a query
src/index.ts            RAG chat: retrieve, then answer with Ollama
src/retrieve.ts         shared retrieval function
src/utils/embed.ts      embedding with task prefixes
src/utils/store.ts      database folder and table name
```

## What I learned

- **Chunk by structure, not by size.** Each chunk starts with its heading path (`Shock > Basic Mechanics > Duration of Shock`), so a short passage keeps its context.
- **Embedding prefixes matter.** `nomic-embed-text` was trained with `search_query:` on questions and `search_document:` on documents. Without them, search gets worse and nothing warns you. Each embedding model documents its own convention.
- **Vector search and BM25 complement each other.** Vectors match meaning: "does shock stack?" finds "only the highest magnitude has an effect". BM25 matches exact terms and names, like "Shaper of Storms".
- **You don't need a vector index (ANN) at small scale.** With a few dozen rows, brute-force search is exact and instant. Indexes like IVF-PQ pay off at tens of thousands of rows, in exchange for approximate results.
- **Distance tells you something.** Questions the guide covers scored around 0.21 cosine distance. An out-of-scope question ("best build for a witch?") scored 0.44, and the model correctly said "I don't know".
- **Debug retrieval and generation separately.** For "can fire damage shock?", retrieval found the right chunk, but `llama3.2:3b` still said "I don't know". `gpt-oss:20b` answered correctly with the same context, in 47 seconds. Check the retrieved sources first: if the right chunk is there, the problem is the model or the prompt.
- **LanceDB keeps versions.** Every `overwrite` ingest creates a new table version, and the folder grows until you run `optimize`.

## Next steps

- Hybrid search (vector + BM25) for the cases where embeddings miss.
- More guides.
- Compare chat models on quality and speed.

## Data source

`data/shock-guide.md` is translated and restructured from ["PoE 2 Shock Explained"](https://mobalytics.gg/poe-2/guides/shock) by Dreamcore, published on Mobalytics. All credit for the guide content goes to its author.
