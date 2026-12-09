import ollama from "ollama";

const prompt = process.argv.slice(2);
console.log(prompt);

try {
  const response = await ollama.chat({
    model: "llama3.2:3b",
    messages: [
      {
        role: "system",
        content:
          "If you don't have the answer, do not try to explain, just return: I don't know",
      },
      {
        role: "user",
        content: prompt[0],
      },
    ],
  });

  console.log(response.message.content);
} catch (error) {
  console.error(error);
}
