import matter from "gray-matter";
import { readFile } from "node:fs/promises";
import path from "node:path";
const dirname = import.meta.dirname;

const filePath = path.join(dirname, "..", "data", "shock-guide.md");
const file = await readFile(filePath, "utf8");

const mattered = matter(file);
console.log(mattered.data);
