import { readFile } from "node:fs/promises";

const input = await readFile("day01/input", "utf8");

const ids: number[] = input.trim().split("\n").map(id => Number(id));

const idCount : Record<number, number> = {};

ids.forEach(id => {
    if (!idCount[id]) {
        idCount[id] = 1
    }

    idCount[id]++;
});

const sortedIdCountsDesc = Object.entries(idCount).sort(([, countA], [, countB]) => countB - countA);
const sortedIdCountsAsc = Object.entries(idCount).sort(([, countA], [, countB]) => countA - countB);

let productMax = 1;
let productMin = 1;
for (let i = 0; i < 3; i++) {
    const idMax = sortedIdCountsDesc[i];
    const idMin = sortedIdCountsAsc[i];
    if (!idMax || !idMin) {
        throw new Error("what?!");
    }

    productMax *= Number(idMax[0]);
    productMin *= Number(idMin[0]);
}

console.log(`Max: ${productMax}`);
console.log(`Min: ${productMin}`);
