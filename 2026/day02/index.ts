import { constants } from "node:buffer";
import { readFile } from "node:fs/promises";

const input = (await readFile("day02/input", "utf8")).trim();

const waypointsPattern: string = "roygbv";
let waypoints: string = waypointsPattern.repeat(constants.MAX_STRING_LENGTH / waypointsPattern.length);

function waypointLength(instructions: string): number {
    let currentPosition = 0;

    for (const instruction of instructions) {
        do {
            currentPosition++;
        } while (waypoints[currentPosition] != instruction)
    }

    return currentPosition;
}


console.log(waypointLength(input));

// Part 2

let instructionsCount: Record<string, number> = {}

const waypointMap: Record<string, string> = { r: "v", o: "r", y: "o", g: "y", b: "g", v: "b", }         

for (const instruction of input) {
    if (!instructionsCount[instruction]) 
    {
        instructionsCount[instruction] = 0;
    }

    instructionsCount[instruction]++
}

let newInstruction = "";

let currentWaypoint: string | undefined = waypointsPattern[0];

for (let i = 0; i < input.length; i++) {
    if (!currentWaypoint) {
        throw new Error("huh!?");
    }

    let count = instructionsCount[currentWaypoint];

    if (count === undefined) {
        throw new Error("no waypoint count!?");
    }

    if (count > 0) {
        newInstruction += currentWaypoint;
        instructionsCount[currentWaypoint] = count - 1;
    }
    else {
        let nextOptimalWaypoint = waypointMap[currentWaypoint] ?? "";
        for (let j = 0; j < 5; j++) {
            let count = instructionsCount[currentWaypoint];
            if (count === undefined) {
                throw new Error("no waypoint count!?");
            }

            if ((instructionsCount[nextOptimalWaypoint] ?? 0) > 0) {
                newInstruction += nextOptimalWaypoint;
                instructionsCount[currentWaypoint] = count - 1;
                break;
            }

            nextOptimalWaypoint = waypointMap[nextOptimalWaypoint] ?? "";
        }

        currentWaypoint = nextOptimalWaypoint;
    }
}

console.log(waypointLength(newInstruction));
