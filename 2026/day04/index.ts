import { readFile } from "node:fs/promises";

const input = await readFile("day04/example_input", "utf8");

type BarcodeContent = "r" | "g" | "b" | "y" | "o" | "v" | "?";

const allColorsOptions: BarcodeContent[] = ["r", "g", "b", "y", "o", "v"];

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

function getPermutations(illegibleColors: number, colors: BarcodeContent[]): string[] {
    // colors: ["r", "g", "b"]
    // indexes: [1, 0, 2, 0]
    // -> next permutation: "grbr"

    const indexes = [];
    for (let i = 0; i < illegibleColors; i++) {
        indexes.push(0);
    }

    let tmpCount = 0;
    let permutations: string[] = [];
    while (tmpCount < 5) {
        console.log("\n");
        tmpCount++;

        // console.log(permutations);
        if (indexes.filter(index => index === colors.length - 1).length === indexes.length) {
            console.log("indexes are at max");
            break;
        }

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

        const lastColor = colors[colors.length - 1];
        const lastIndex = indexes[indexes.length - 1];
        console.log(`indexes: ${indexes}`);
        // console.log(`indexes length - 1: ${indexes.length - 1}`);
        // console.log(`colors length - 1: ${colors.length - 1}`);
        if (!lastColor === undefined || !lastIndex === undefined) {
            throw new Error("what?");
        }

        // Increment indexes
        for (let i = illegibleColors - 1; i > 0; i--) {
            const color = indexes[i];
            console.log(`Increment loop | i: ${i} -> ${color}`);
            if (color !== undefined) {
                console.log(`Color exist | i: ${i} -> ${color}`);
                if (colors[color] === lastColor) {
                    console.log("Index at max");
                    indexes[i] = 0
                    indexes[i - 1]!++;
                }
                else {
                    console.log("incrementing");
                    indexes[i]!++;
                    break;
                }
            }
            console.log(`indexes from loop: ${indexes}`);
        }
    }

    return permutations;
}

// for each barcode
// Get all permutations if contains one or more ?
// filter on those that generates barcode
// loop all and see which one gives the shortest generating pattern

barcodes.forEach(barcode => {
    const numberOfIllegibleColors = barcode.filter(char => char === "?").length;
    for (let i = 0; i < numberOfIllegibleColors; i++) {
        for (let j = 0; j < allColorsOptions.length; j++) {
            allColorsOptions.length        
        }
    }
});

// console.log(findShortestGeneratingPattern(barcodes[0]!.join("")));

console.log(getPermutations(3, ["r", "g"]));

