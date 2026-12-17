import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const readInstructions = (desc) => {
    let match = desc.match(/^(\w+) is at (\w+),(\d+)$/);
    if (match != null) {
        return { type: 'location', id: match[1], x: match[2], y: match[3] };
    }
    match = desc.match(/^(\w+) is ([-+]?\d+),([-+]?\d+) from (\w+)$/)
    if (match != null) {
        return { type: 'from', id: match[1], x: match[2], y: match[3], from: match[4] };
    }
    match = desc.match(/^(\w+) is between (\w+) and (\w+)$/)
    if (match != null) {
        return { type: 'between', id: match[1], from: match[2], to: match[3] };
    }
    throw new Error('Unexpected instruction: ' + desc)
};

const instructions = Object.fromEntries(input.split('\n').map(readInstructions).map(i => [i.id, i]));

const findId = (id) => {
    const instruction = instructions[id];
    if (instruction == null) throw new Error('No instruction for id: ' + id);
    switch (instruction.type) {
        case 'location':
            return { x: instruction.x, y: instruction.y };
        case 'from': {
            const from = findId(instruction.from);
            return {
                x: (Number(from.x) + Number(instruction.x)).toString(),
                y: (Number(from.y) + Number(instruction.y)).toString(),
            };
        }
        case 'between': {
            const from = findId(instruction.from);
            const to = findId(instruction.to);
            return {
                x: (Number(from.x) + (Number(to.x) - Number(from.x)) / 2).toString(),
                y: (Number(from.y) + (Number(to.y) - Number(from.y)) / 2).toString(),
            };
        }
    }
}

console.log(findId('SHOVEL'));
