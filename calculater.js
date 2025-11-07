const result = document.getElementById('result');
const historyEl = document.getElementById('resulthistory_h');

let current = '0';
let history = '';
let computed = false;

function updateScreen() {
    result.innerText = current;
    historyEl.innerText = history;
}

function handleButtonPress(value) {
    if (value === 'C') {
        current = '0';
        history = '';
        computed = false;
    } else if (value === '←') {
        if (computed) {
            current = '0';
            computed = false;
        } else {
            current = current.slice(0, -1) || '0';
        }
    } else if (value === '=') {
        try {
            let expr = current.replace(/×/g, '*').replace(/÷/g, '/');
            let res = eval(expr);
            if (!isFinite(res) || isNaN(res)) {
                current = 'Error';
            } else {
                history = current + ' =';
                current = String(res);
                computed = true;
            }
        } catch {
            current = 'Error';
        }
    } else if (value === 'X2') {
        if (current === '0' || current === 'Error') return;
        let v = parseFloat(current);
        history = `sqr(${v})`;
        current = String(v * v);
        computed = true;
    } else if (value === '√') {
        if (current === '0' || current === 'Error') return;
        let v = parseFloat(current);
        if (v < 0) {
            current = 'Error';
        } else {
            history = `sqrt(${v})`;
            current = String(Math.sqrt(v));
            computed = true;
        }
    } else if (value === '±') {
        if (current !== '0' && current !== 'Error') {
            current = String(parseFloat(current) * -1);
        }
    } else if (value === '%') {
        try {
            current = String(parseFloat(current) / 100);
            computed = true;
        } catch {
            current = 'Error';
        }
    } else {
        // Numbers and ops
        // If we just computed a result, and type a number, reset.
        // If we type an operator, continue with result.
        let isOp = ['+', '-', '×', '÷'].includes(value);

        if (computed && !isOp) {
            current = value;
            history = '';
            computed = false;
        } else {
            if (current === '0' && !isOp) {
                current = value;
            } else {
                // simple append
                current += value;
            }
            computed = false;
        }
    }
    updateScreen();
}

document.addEventListener('keydown', (e) => {
    let k = e.key;
    if (k >= '0' && k <= '9') handleButtonPress(k);
    if (k === '.') handleButtonPress('.');
    if (k === '+') handleButtonPress('+');
    if (k === '-') handleButtonPress('-');
    if (k === '*') handleButtonPress('×');
    if (k === '/') { e.preventDefault(); handleButtonPress('÷'); }
    if (k === 'Enter') handleButtonPress('=');
    if (k === 'Backspace') handleButtonPress('←');
    if (k === 'Escape') handleButtonPress('C');
    if (k === '(') handleButtonPress('(');
    if (k === ')') handleButtonPress(')');
});

updateScreen();
