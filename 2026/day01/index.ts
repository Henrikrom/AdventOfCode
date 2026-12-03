import { readFile } from "node:fs/promises";

const input = await readFile("day01/example_input", "utf8");
console.log(input);

