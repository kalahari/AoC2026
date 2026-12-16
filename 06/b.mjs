import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const lines = input.split('\n');

const connections = {};

for (const line of lines) {
    const [src, dest] = line.split('-');
    const dests = dest.split(',');
    if (connections[src] == null) connections[src] = [];
    for (const d of dests) {
        if (connections[d] == null) connections[d] = [];
        if (!connections[src].includes(d)) connections[src].push(d);
        if (!connections[d].includes(src)) connections[d].push(src);
    }
}

const size = Math.sqrt(Object.keys(connections).length);
const grid = Array.from({ length: size }, () => Array(size).fill(null));

const corners = Object.entries(connections).filter(c => c[1].length == 2).map(c => ({ k: c[0], v: c[1]}));

if (corners.length != 4) throw new Error('Wrong number of corners: ' + JSON.stringify(corners));

const origin = corners[0].k;
grid[0][0] = origin;
const walked = [origin];

const nextSide = (from) => connections[from].filter(t => connections[t].length == 3 && !walked.includes(t))[0];

const nextCorner = (from) => connections[from].filter(t => connections[t].length == 2 && !walked.includes(t))[0];

const nextNode = (a, b) => connections[a].filter(t => connections[b].includes(t) && !walked.includes(t))[0];

grid[0][1] = connections[origin][0];
walked.push(grid[0][1])
grid[1][0] = connections[origin][1];
walked.push(grid[1][0])
for (let i = 2; i < size - 1; i++) {
    grid[0][i] = nextSide(grid[0][i - 1]);
    walked.push(grid[0][i]);
    grid[i][0] = nextSide(grid[i - 1][0]);
    walked.push(grid[i][0]);
}
grid[0][size - 1] = nextCorner(grid[0][size - 2]);
walked.push(grid[0][size - 1])
grid[size - 1][0] = nextCorner(grid[size - 2][0]);
walked.push(grid[size - 1][0])
for (let i = 1; i < size - 1; i++) {
    grid[size - 1][i] = nextSide(grid[size - 1][i - 1]);
    walked.push(grid[size - 1][i]);
    grid[i][size - 1] = nextSide(grid[i - 1][size - 1]);
    walked.push(grid[i][size - 1]);
}
grid[size - 1][size - 1] = nextCorner(grid[size - 2][size - 1]);
walked.push(grid[size - 1][size - 1]);
for (let i = 1; i < size - 1; i++) {
    for (let j = 1; j < size - 1; j++) {
        grid[i][j] = nextNode(grid[i - 1][j], grid[i][j - 1]);
        walked.push(grid[i][j]);
    }
}

// check
if (walked.length != Object.keys(connections).length) throw new Error('Not all connections walked');
for (let i = 0; i < size - 1; i++) {
    for (let j = 0; j < size - 1; j++) {
        const id = grid[i][j];
        if (!walked.includes(id)) throw new Error('Id not walked: ' + id);
    }
}

for (let i = 0; i < size - 1; i++) {
    for (let j = 0; j < size - 1; j++) {
        const id = grid[i][j];
        if (['1', '2', '3', '2026'].includes(id)) console.log({ id, i: i + 20, j: 66 - j });
    }
}
