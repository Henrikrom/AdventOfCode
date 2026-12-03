import { constants } from "node:buffer";
import { readFile } from "node:fs/promises";

const input = (await readFile("day02/example_input", "utf8")).trim();

const waypointsPattern: string = "roygbv";
let waypoints: string = waypointsPattern.repeat(constants.MAX_STRING_LENGTH / waypointsPattern.length);
let currentPosition = 0;

for (const instruction of input) {
    do {
        currentPosition++;
    } while (waypoints[currentPosition] != instruction)
}

console.log(currentPosition);

// Part 2

let instructionsCount: Record<string, number> = {}
for (const instruction of input) {
    if (!instructionsCount[instruction]) 
    {
        instructionsCount[instruction] = 0;
    }

    instructionsCount[instruction]++
}

console.log(Object.entries(instructionsCount).slice(0,10));

