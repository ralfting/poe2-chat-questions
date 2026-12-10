import ollama from "ollama";
import { Hit, retrieve } from "./retrieve";

const TOP_K = 4;
// "llama3.2:3b" "gpt-oss:20b".
const CHAT_MODEL = "gpt-oss:20b";

const question = process.argv.slice(2).join(" ");
if (!question) {
  console.error('Uso: npm run dev -- "sua pergunta"');
  process.exit(1);
}

function buildSystemnPrompt(hits: Hit[]): string {
  const context = hits
    .map((hit, idx) => `[${idx + 1}] ${hit.text}`)
    .join("\n\n");

  return [
    "You answer questions about Path of Exile 2 using ONLY the context below.",
    "If the context does not contain the answer, reply exactly: I don't know",
    "Answer in 1-3 sentences and cite the sources you used like [1].",
    "",
    "Context:",
    context,
  ].join("\n");
}

try {
  const hits = await retrieve(question, TOP_K);

  const systenmContent = buildSystemnPrompt(hits);

  const response = await ollama.chat({
    model: CHAT_MODEL,
    options: {
      temperature: 0,
    },
    messages: [
      {
        role: "system",
        content: systenmContent,
      },
      {
        role: "user",
        content: question,
      },
    ],
  });
  console.log(response.message.content);
  console.log("\nFontes:");
  hits.forEach((hit, i) =>
    console.log(`[${i + 1}] ${hit._distance.toFixed(3)} ${hit.id}`),
  );
} catch (error) {
  console.error(error);
}
