import { constants } from "node:buffer";
import { readFile } from "node:fs/promises";

const input = await readFile("day02/example_input", "utf8");

const waypointsPattern: string = "roygbv";

let waypoints: string = waypointsPattern.repeat(Math.floor(constants.MAX_STRING_LENGTH / waypointsPattern.length));

console.log(input);
