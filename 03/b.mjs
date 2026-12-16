import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const trees = input.split('\n').map(x => Array.from(x));

const rows = trees.length;
const cols = trees[0].length;

let squares = 0;

for (let row = 0; row < (rows - 1); row++) {
  for (let col = 0; col < (cols - 1); col++) {
    if (trees[row][col] == '#') {
      for (let sideA = 1; col + sideA < cols; sideA++) {
        for (let sideB = 0; row + sideB < rows; sideB++) {
          if (
            trees[row + sideB]?.[col + sideA] == '#'
            && trees[row + sideA]?.[col - sideB] == '#'
            && trees[row + sideA + sideB]?.[col - sideB + sideA] == '#'
          ) squares++;
        }
      }
    }
  }
}

console.log(squares);
