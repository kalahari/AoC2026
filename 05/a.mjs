import fs from 'node:fs';

const input = fs.readFileSync(0, 'utf8');

const readButton = (desc) => {
    let match = desc.match(/^\[(\d+)\]$/);
    if (match != null) {
        return { type: 'digit', value: match[1] };
    }
    match = desc.match(/^\[\*(\d+)\]$/)
    if (match != null) {
        return { type: 'multiply', value: match[1] };
    }
    match = desc.match(/^\[\/(\d+)\]$/)
    if (match != null) {
        return { type: 'divide', value: match[1] };
    }
    match = desc.match(/^\[(\d+)\-\>(\d+)\]$/)
    if (match != null) {
        return { type: 'replace', from: match[1], to: match[2] };
    }
    if (desc == '[oct]') {
        return { type: 'octal' };
    }
    if (desc == '[bksp]') {
        return { type: 'backspace' };
    }
    throw new Error('Unexpected button: ' + desc)
};

const buttons = input.split(' ').map(readButton);

const pressButton = (input, button) => {
    switch (button.type) {
        case 'digit':
            if (input == '0') return button.value;
            return input + button.value;
        case 'multiply':
            if (input == '0') return '0';
            return (Number(input) * Number(button.value)).toString();
        case 'divide':
            return Math.floor(Number(input) / Number(button.value)).toString();
        case 'replace':
            return input.replaceAll(button.from, button.to);
        case 'octal':
            return Number(input).toString(8);
        case 'backspace':
            if (input.length <= 1) return '0';
            return input.slice(0, input.length - 1);
    }
    throw new Error('Unexpected input: ' + input + ', button: ' + button)
}

const pressButtons = (input) => buttons.map(b => pressButton(input, b));

const numbers = { '0': true };
pressButtons('0').forEach(v => { numbers[v] = true });
pressButtons('0').forEach(v => pressButtons(v).forEach(vv => { numbers[vv] = true }));
pressButtons('0').forEach(v => pressButtons(v).forEach(vv => pressButtons(vv).forEach(vvv =>{ numbers[vvv] = true })));

console.log(Object.keys(numbers).map(n => Number(n)).reduce((acc, val) => acc + val, 0));
