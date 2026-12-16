import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const lines = input.split('\n');

let instructions = 0;

const combinations = (len, alphabet) => {
    if (len == 1) return alphabet;
    return alphabet.flatMap(l => combinations(len - 1, alphabet).map(x => l + x));
};

const tryPattern = (line, pattern) => {
    const repeat = Math.ceil(line.length / pattern.length);
    const candidate = pattern.repeat(repeat);
    for (let i = 0; i < line.length; i++) {
        if (line[i] != '?' && line[i] != candidate[i]) return false;
    }
    return true;
};

const findPattern = (line, patterns) => {
    for (const pattern of patterns) {
        if (tryPattern(line, pattern)) return pattern;
    }
    return null;
}

for (const line of lines) {
    const alphabet = Array.from(new Set(Array.from(line).filter(x => x != '?')));
    if (alphabet.length == 0) {
        instructions++;
        console.log({ line, pattern: 'r', instructions });
        continue;
    }
    for (let i = 1; i <= line.length; i++) {
        const combos = combinations(i, alphabet);
        console.log({line, i, alphabet, combos});
        const match = findPattern(line, combos);
        if (match != null) {
            instructions += i;
            console.log({ line, pattern: match, instructions });
            break;
        }
    }
}

console.log(instructions);
