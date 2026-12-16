const readline = require('node:readline');

const c = {};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false,
});

rl.on('line', (line) => {
  if (c[line]) { c[line]++; } else { c[line] = 1 }
});

const m = [['', 999], ['', 999], ['', 999]];

rl.on('close', () => {
  for (const [key, value] of Object.entries(c)) {
    if (value < m[0][1]) {
      m[2] = m[1];
      m[1] = m[0];
      m[0] = [key, value];
    } else if (value < m[1][1]) {
      m[2] = m[1];
      m[1] = [key, value];
    } else if (value < m[2][1]) {
      m[2] = [key, value];
    }

  }
  console.log(JSON.stringify(m));
  console.log(Number(m[0][0]) * Number(m[1][0]) * Number(m[2][0]));
});
