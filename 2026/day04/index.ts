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

function getPermutations(barcode: string, illegibleColors: number, colors: BarcodeContent[]): string[] {

}

// for each barcode
// Get all permutations if contains one or more ?
// filter on those that generates barcode
// loop all and see which one gives the shortest generating pattern

barcodes.forEach(barcode => {
    const numberOfIllegibleColors = barcode.filter(char => char === "?").length;
    for (let i = 0; i < numberOfIllegibleColors; i++) {
        for (let j = 0; j < allColorsOptions.length; j++) {
allColorsOptions.length        }
    }
});

console.log(findShortestGeneratingPattern(barcodes[0]!.join("")));
