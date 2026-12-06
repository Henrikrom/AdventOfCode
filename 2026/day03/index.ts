import { readFile } from "node:fs/promises";

const input = await readFile("day03/input", "utf8");

type MapItem = "#" | ".";
type MapCoordinate = [number, number];

const map = input.trim().split("\n").map(line => [...line] as MapItem[]);

function isSquare(firstTree: MapCoordinate, secondTree: MapCoordinate): boolean {
    const distanceBetweenTrees = secondTree[1] - firstTree[1];

    if (map[firstTree[0] + distanceBetweenTrees] &&
        map[secondTree[0] + distanceBetweenTrees] &&
        map[firstTree[0] + distanceBetweenTrees]![firstTree[1]] === "#" &&
        map[secondTree[0] + distanceBetweenTrees]![secondTree[1]] === "#" 
       ) return true;

   return false;
}

function getNextTree(mapCoordinate: MapCoordinate): MapCoordinate | undefined {
    const row = mapCoordinate[0];
    const col = mapCoordinate[1];

    for (let i = col + 1; i < map[0]!.length; i++) {
        if (map[row]![i] === "#") {
            return [row, i];
        }
    }
}

function part1(): number {
    let squareCount = 0;

    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row]!.length; col++) {
            let columnToCheck = col;

            if (map[row]![col] === "#") {
                for (let i = 0; i < map[row]!.length; i++) {
                    let nextTree = getNextTree([row, columnToCheck]);
                    if (nextTree) {
                        if (isSquare([row,col], nextTree)) {
                            squareCount++;
                        }

                        columnToCheck = nextTree[1];
                    }
                }

            }
        }
    }

    return squareCount;
}

console.log(part1());

