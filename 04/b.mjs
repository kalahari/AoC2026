import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const line = input.split('\n').join('');

// let instructions = 0;

// function* combinations(len, alphabet, prefix) {
//     if (len == 1) {
//         if (line[0] != '?') {
//             yield line[0];
//             return;
//         }
//         for (const letter of alphabet) {
//             yield prefix + letter;
//         }
//         return;
//     };
//     if (line[len - 1] != '?') {
//         yield prefix + line[len -1];
//         return;
//     }
//     for (const letter of alphabet) {
//         yield* combinations(len - 1, alphabet, prefix + letter);
//     }
// }

// const tryPattern = (line, pattern) => {
//     const repeat = Math.ceil(line.length / pattern.length);
//     const candidate = pattern.repeat(repeat);
//     for (let i = 0; i < line.length; i++) {
//         if (line[i] != '?' && line[i] != candidate[i]) return false;
//     }
//     return true;
// };

// const alphabet = Array.from(new Set(Array.from(line).filter(x => x != '?')));

// for (let i = 1; i <= line.length; i++) {
//     console.log({i});
//     for (const pattern of combinations(i, alphabet, '')) {
//         if (tryPattern(line, pattern)) {
//             console.log({match: true, pattern, instructions: pattern.length})
//             process.exit(0);
//         // } else {
//         //     console.log({match: false, pattern})
//         }
//     }
// }

function tryLength(patternLen) {
    const pattern = Array.from('?'.repeat(patternLen));
    for (let segmentIdx = 0; segmentIdx < Math.ceil(line.length / patternLen); segmentIdx++) {
        const segment = line.slice(patternLen * segmentIdx, patternLen * (segmentIdx + 1));
        for (let patternIdx = 0; patternIdx < segment.length; patternIdx++) {
            if (segment[patternIdx] == '?') continue;
            if (pattern[patternIdx] == '?') {
                pattern[patternIdx] = segment[patternIdx];
                continue;
            }
            if (segment[patternIdx] != pattern[patternIdx]) {
                console.log({ match: false, pattern, segment, patternLen, segmentIdx, patternIdx });
                return;
            }
        }
    }
    console.log({match: true, pattern, instructions: patternLen});
    process.exit(0);
}

for (let patternLen = 1; patternLen <= line.length; patternLen++) {
    tryLength(patternLen);
    
}
