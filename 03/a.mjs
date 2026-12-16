import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const trees = input.split('\n').map(x => Array.from(x));

const rows = trees.length;
const cols = trees[0].length;

let squares = 0;

for (let row = 0; row < (rows - 1); row++) {
  for (let col = 0; col < (cols - 1); col++) {
    if (trees[row][col] == '#') {
      for (let side = 1; row + side < rows; side++) {
        if (trees[row][col + side] == '#' && trees[row + side][col] == '#' && trees[row + side][col + side] == '#') squares++;
      }
    }
  }
}

console.log(squares);
