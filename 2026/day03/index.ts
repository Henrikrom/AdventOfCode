import { readFile } from "node:fs/promises";

const input = await readFile("day03/input", "utf8");

type MapItem = "#" | ".";
type MapCoordinate = [number, number];

const map = input.trim().split("\n").map(line => [...line] as MapItem[]);

function isSquare(firstTree: MapCoordinate, secondTree: MapCoordinate): boolean {
    const firstToSecondTreeVector = [secondTree[0] - firstTree[0], secondTree[1] - firstTree[1]];
    const firstToSecondTreeVectorRotated = [firstToSecondTreeVector[1], -1 * firstToSecondTreeVector[0]!];

    const firstTreePlussFirstToSecondTreeVector: MapCoordinate = [firstTree[0] + firstToSecondTreeVectorRotated[0]!, firstTree[1] + firstToSecondTreeVectorRotated[1]!];
    const secondTreePlussFirstToSecondTreeVector: MapCoordinate = [secondTree[0] + firstToSecondTreeVectorRotated[0]!, secondTree[1] + firstToSecondTreeVectorRotated[1]!];

    const firstTreePlussFirstToSecondTreeVectorRow = map[firstTreePlussFirstToSecondTreeVector[0]];
    const secondTreePlussFirstToSecondTreeVectorRow = map[secondTreePlussFirstToSecondTreeVector[0]];
    if (!firstTreePlussFirstToSecondTreeVectorRow || !secondTreePlussFirstToSecondTreeVectorRow) {
        return false;
    }

    if (firstTreePlussFirstToSecondTreeVectorRow[firstTreePlussFirstToSecondTreeVector[1]] === "#" && 
        secondTreePlussFirstToSecondTreeVectorRow[secondTreePlussFirstToSecondTreeVector[1]] === "#") {
        return true;
    }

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

// #.###
// .##.#
// ##.##
// .#.#.
// .##.#
function part2(): number {
    let squareCount = 0;

    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row]!.length; col++) {
            if (map[row]![col] === "#") {
                for (let j = row; j < map.length; j++) {
                    let columnToCheck = col;
                    for (let i = 0; i < map[row]!.length; i++) {
                        let nextTree = getNextTree([j, columnToCheck]);
                        if (nextTree) {
                            if (isSquare([row,col], nextTree)) {
                                squareCount++;
                            }

                            columnToCheck = nextTree[1];
                        }
                        else {
                            break;
                        }
                    }
                }
            }
        }
    }

    return squareCount;
}

console.log(part1());
console.log(part2());
