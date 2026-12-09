import { readFile } from "node:fs/promises";

const input = await readFile("day04/input", "utf8");

type BarcodeContent = "r" | "g" | "b" | "y" | "o" | "v" | "?";

const barcodes: BarcodeContent[][] = input.trim().split("\n").map(line => [...line] as BarcodeContent[]);

function generatesBarcode(barcodePattern: string, barcode: string): boolean {
    return barcode === barcodePattern.repeat(barcode.length).slice(0, barcode.length);
}

function findShortestGeneratingPattern(barcode: string): string {
    let shortestGenertingPattern = barcode;
    for (let i = barcode.length - 1; i > 0; i--) {
        const shortenedBarcode = barcode.slice(0, i);
        if (generatesBarcode(shortenedBarcode, barcode)) {
            shortestGenertingPattern = shortenedBarcode;
        }
    }

    return shortestGenertingPattern;
}

// 0,0,0,0
function incrementIndexes(indexes: number[], maxIndex: number): void {
    const lastIndex = indexes.length - 1;
    if (lastIndex !== undefined) {
        if (indexes[lastIndex] === maxIndex) {
            console.log("last index at max");
            indexes[lastIndex] = 0;
            for (let i = indexes.length - 2; i >= 0; i--) {
                if (indexes[i] === maxIndex) {
                    indexes[i] = 0;
                }
                else {
                    indexes[i]!++;
                    break;
                }
            }
        }
        else {
            console.log(`incrementing last index ${lastIndex} | ${indexes.length}`);
            indexes[lastIndex]!++;
        }
    }
}

function getPermutations(illegibleColors: number, colors: BarcodeContent[]): string[] {
    // colors: ["r", "g", "b"]
    // indexes: [1, 0, 2, 0]
    // -> next permutation: "grbr"

    const indexes = [];
    for (let i = 0; i < illegibleColors; i++) {
        indexes.push(0);
    }

    let permutations: string[] = [];
    while (true) {
        console.log("\n");

        let permutation = "";

        // Get permutation from current indexes
        for (let i = 0; i < illegibleColors; i++) {
            // console.log(`creating permutation | i: ${i} | indexes: ${indexes}`);
            let permutationIndex = indexes[i];
            if (permutationIndex === undefined) {
                throw new Error("permutationIndex doesn't exist");
            }

            permutation += colors[permutationIndex];
        }

        console.log(`pushing permutataion ${permutation}`);
        permutations.push(permutation);

        if (indexes.filter(index => index === colors.length - 1).length === indexes.length) {
            console.log("indexes are at max");
            break;
        }

        const lastColor = colors[colors.length - 1];
        const lastIndex = indexes[indexes.length - 1];
        if (!lastColor === undefined || !lastIndex === undefined) {
            throw new Error("what?");
        }

        // Increment indexes
        incrementIndexes(indexes, colors.length - 1);
    }

    return permutations;
}

function part1(): number {
    // for each barcode
    // Get all permutations if contains one or more ?
    // filter on those that generates barcode
    // loop all and see which one gives the shortest generating pattern

    let sum = 0;
    barcodes.forEach(barcode => {
        const numberOfIllegibleColors = barcode.filter(char => char === "?").length;
        if (numberOfIllegibleColors === 0) {
            sum += findShortestGeneratingPattern(barcode.join("")).length;
        }
        else if (numberOfIllegibleColors === barcode.length) {
            sum += 1;
        }
        else {
            let uniqueColors: Record<string, boolean> = {}
            barcode.forEach(color => {
                if (color !== "?" && !uniqueColors[color]) {
                    uniqueColors[color] = true;
                }
            });
            const uniqueColorsList = Object.keys(uniqueColors);
            console.log(`Unique color list for barcode ${barcode} -> ${uniqueColorsList}`);

            const permutationsForBarcode = getPermutations(numberOfIllegibleColors, [...uniqueColorsList] as BarcodeContent[]);
            console.log(`permutationForBarcode: ${permutationsForBarcode} | number of perms: ${permutationsForBarcode.length}`);

            let generatingPermuations: string[] = [];
            for (let i = 0; i < permutationsForBarcode.length; i++) {
                let illegibleColorsCount = 0;
                let permutationTmp = "";
                for (let k = 0; k < barcode.length; k++) {
                    const barcodeLetter = barcode[k];
                    if (barcodeLetter !== "?") {
                        permutationTmp += barcodeLetter;
                    }
                    else {
                        console.log("Using permuation");
                        permutationTmp += permutationsForBarcode[i]![illegibleColorsCount];
                        illegibleColorsCount++;
                    }
                    console.log(`i: ${i} | k: ${k} | illegibleColorsCount: ${illegibleColorsCount} | permutationTmp: ${permutationTmp}`);
                }

                console.log(`permutationTmp: ${permutationTmp}`);
                generatingPermuations.push(permutationTmp);
            }

            console.log(`Generating permutations: ${generatingPermuations}`);

            let optimalPermutation = "";
            generatingPermuations.forEach(permutation => {
                console.log(`Checking perm ${permutation} for shorted generating option`);
                let shortestPermutationVersion = findShortestGeneratingPattern(permutation);
                console.log(`found shortest generating option ${shortestPermutationVersion}`);
                if (optimalPermutation === "") {
                    optimalPermutation = shortestPermutationVersion
                }
                else if (shortestPermutationVersion.length < optimalPermutation.length) {
                    optimalPermutation = shortestPermutationVersion;
                }
            });

            console.log(`Final optimal permuation: ${optimalPermutation}`);

            sum += optimalPermutation.length;
        }
    });

    return sum;
}


function getWrapMatrix(line: string, columns: number): string[][] {
    let wrapMatrix: string[][] = [];
    const rowCount = Math.ceil(line.length / columns);
    for (let i = 0; i < rowCount; i++) {
        const row = line.slice(i * columns, (i + 1) * columns);
        wrapMatrix.push([...row]);
    }

    return wrapMatrix;
}

function part2(): number {
    const barcode: string = barcodes.flat().join("");

    let shortestColumnLength = barcode.length;
    for (let i = barcode.length; i > 0; i--) {
        const wrapMatrix = getWrapMatrix(barcode, i);

        let allColumnsHaveUniqueColors = true;
        for (let col = 0; col < i; col++) {
            const column = wrapMatrix.map(row => row[col]);
            const columnFiltered = column.filter(color => color !== undefined && color !== "?")
            const columnHasOnlyOneUniqueColor = new Set(columnFiltered).size <= 1;
            if (!columnHasOnlyOneUniqueColor) {
                allColumnsHaveUniqueColors = false;
                break;
            }
        }

        if (allColumnsHaveUniqueColors) {
            shortestColumnLength = i;
        }
    }

    return shortestColumnLength;
}

// console.log(part1());
console.log(part2());
