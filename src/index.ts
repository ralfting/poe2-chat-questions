import ollama from "ollama";
import { retrieve } from "./retrieve";
import { buildSystemnPrompt } from "./utils/buildSystemPrompt";

const TOP_K = 4;
// "llama3.2:3b" "gpt-oss:20b".
const CHAT_MODEL = "gpt-oss:20b";

const question = process.argv.slice(2).join(" ");
if (!question) {
  console.error('Uso: npm run dev -- "sua pergunta"');
  process.exit(1);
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
