import { Hit } from "../retrieve";

export function buildSystemnPrompt(hits: Hit[]): string {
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
