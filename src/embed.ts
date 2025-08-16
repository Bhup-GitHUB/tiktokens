import "dotenv/config";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function main() {
  const result = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: "Hello world",
    encoding_format: "float",
  });
  console.log(result.data);
}
