// test input: [9] [*9] [/2] [1->9] [oct] [bksp]
// input:  [bksp] [9] [2] [*5] [oct] [1->9] [0->3] [*9] [/2]


type Button = | { op: "[A]"; value: number }
              | { op: "[*A]"; value: number }
              | { op: "[/A]"; value: number }
              | { op: "[A->B]"; value: number; secondValue: number }
              | { op: "[oct]" }
              | { op: "[bksp]" };


const operations: Button[] = [
    { op: "[bksp]" },
    { op: "[A]", value: 9 },
    { op: "[A]", value: 2 },
    { op: "[*A]", value: 5 },
    { op: "[oct]" },
    { op: "[A->B]", value: 1, secondValue: 9 },
    { op: "[A->B]", value: 0, secondValue: 3 },
    { op: "[*A]", value: 9 },
    { op: "[/A]", value: 2 },
] 

function incrementIndexes(indexes: number[], maxIndex: number): void {
    const lastIndex = indexes.length - 1;
    if (lastIndex !== undefined) {
        if (indexes[lastIndex] === maxIndex) {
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
            indexes[lastIndex]!++;
        }
    }
}

function getPermutations(buttonsToPress: number, buttons: Button[]): Button[][] {
    const indexes = [];
    for (let i = 0; i < buttonsToPress; i++) {
        indexes.push(0);
    }

    let permutations: Button[][] = [];
    while (true) {

        let permutation: Button[] = [];

        for (let i = 0; i < buttonsToPress; i++) {
            let permutationIndex = indexes[i];
            if (permutationIndex === undefined) {
                throw new Error("permutationIndex doesn't exist");
            }

            permutation.push(buttons[permutationIndex]!);
        }

        if (permutation === undefined) {
            throw new Error("permuation still undefined");
        }

        permutations.push(permutation);

        if (indexes.filter(index => index === buttons.length - 1).length === indexes.length) {
            break;
        }

        const lastColor = buttons[buttons.length - 1];
        const lastIndex = indexes[indexes.length - 1];
        if (!lastColor === undefined || !lastIndex === undefined) {
            throw new Error("what?");
        }

        incrementIndexes(indexes, buttons.length - 1);
    }

    return permutations;
}

function pressButton(currentNumber: number, button: Button): number {
    if (button.op == "[A]") {
        if (currentNumber === 0) {
            return button.value;
        }

        return Number(String(currentNumber) + String(button.value));
    }
    else if (button.op == "[*A]") {
        return currentNumber * button.value;
    }
    else if (button.op == "[/A]") {
        return Math.floor(currentNumber / button.value);
    }
    else if (button.op == "[A->B]") {
        const numberAsString = String(currentNumber);
        let newString = "";
        [...numberAsString].forEach(char => {
            if (Number(char) === button.value) {
                newString += button.secondValue;
            }
            else {
                newString += char;
            }
        });
        
        return Number(newString);
    }
    else if (button.op == "[oct]") {
        return Number(currentNumber.toString(8));
    }
    else if (button.op == "[bksp]") {
        if (String(currentNumber).length === 1) {
            return 0;
        }
        else {
            const numberAsString = String(currentNumber);
            return Number(numberAsString.slice(0, numberAsString.length - 1))
        }
    }

    return 0;
}

function getButtons(number: number): Button[] {
    let buttons = [...operations];

    if (number === 0) {
        buttons = buttons.filter(operation => operation.op === "[A]");
    }

    if (number > 999) {
        buttons = buttons.filter(operation => operation.op !== "[A]");
    }

    if (number < 10) {
        buttons = buttons.filter(operation => operation.op !== "[bksp]");
    }

    if (number > 4095) {
        buttons = buttons =  operations.filter(operation => operation.op !== "[oct]");
    }

    if (number > 1999) {
        buttons =  buttons.filter(operation => !("value" in operation && operation.op === "[*A]" && operation.value === 5));
    }

    if (number > 1111) {
        buttons =  buttons.filter(operation => !("value" in operation && operation.op === "[*A]" && operation.value === 9));
    }

    if (!String(number).includes("0")) {
        buttons =  buttons.filter(operation => !("value" in operation && operation.op === "[A->B]" && operation.value === 0));
    }

    if (!String(number).includes("1")) {
        buttons =  buttons.filter(operation => !("value" in operation && operation.op === "[A->B]" && operation.value === 1));
    }

    return buttons;
}

function part1() {
    let numbersSet = new Set<number>();
    let permutations = getPermutations(3, operations);
    permutations.forEach((buttonPermutation: Button[]) => {
        let microwaveNumber = 0;

        buttonPermutation.forEach(button => {
            microwaveNumber = pressButton(microwaveNumber, button);
        });

        numbersSet.add(microwaveNumber);
    });

    const numbers = [...numbersSet];

    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i]!;
    }

    return sum;
}

let tree: number[][] = [[0]];

let numbersSeen = new Set<number>();

let loopCounter = 0;
while (true) {
    let newLeaves: number[] = [];
    tree[loopCounter]!.forEach(number => {
        if (!numbersSeen.has(number) && number < 10000) {
            let buttons = getButtons(number);
            buttons.forEach(button => {
                const newNumber = pressButton(number, button)
                newLeaves.push(newNumber);
            });
            numbersSeen.add(number);
        }
    });

    if (newLeaves.length === 0) {
        break;
    }

    tree.push(newLeaves);

    loopCounter++;
}

const numbers = [...numbersSeen];

let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i]!;
}

console.log(sum);

// console.log(part1());
