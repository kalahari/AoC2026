import fs from 'node:fs';

const input = Array.from(fs.readFileSync(0, 'utf8'));

let from = 'r';
let to = 'r';
let toIdx = 0;
let acc = 0;
const jumps = {
  r: { r: 6, o: 1, y: 2, g: 3, b: 4, v: 5, x: 0 },
  o: { r: 5, o: 6, y: 1, g: 2, b: 3, v: 4, x: 0 },
  y: { r: 4, o: 5, y: 6, g: 1, b: 2, v: 3, x: 0 },
  g: { r: 3, o: 4, y: 5, g: 6, b: 1, v: 2, x: 0 },
  b: { r: 2, o: 3, y: 4, g: 5, b: 6, v: 1, x: 0 },
  v: { r: 1, o: 2, y: 3, g: 4, b: 5, v: 6, x: 0 },
};

while (input.length) {
  from = to;
  to = 'x';
  let jumpIdx = 0;
  let jump = 0;
  for (let i = 0; i < input.length; i++) {
    jumpIdx = jumps[from][input[i]];
    if (jumpIdx > jumps[from][to]) {
      toIdx = i;
      to = input[i];
      jump = jumpIdx
    }
  }
  acc += jump;
  input.splice(toIdx, 1);
  console.log(JSON.stringify({ from: from, to: to, acc: acc, input: input }));
}
console.log(acc);
