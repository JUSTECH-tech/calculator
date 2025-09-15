let display = document.getElementById('display');
let memory = 0;

function appendToDisplay(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function appendFunction(func) {
    if (display.value === '0') {
        display.value = func;
    } else {
        display.value += func;
    }
}

function clearDisplay() {
    display.value = '0';
}

function memoryStore() {
    try {
        memory = eval(display.value) || 0;
    } catch (error) {
        display.value = 'Error';
        setTimeout(clearDisplay, 1000);
    }
}

function memoryRecall() {
    display.value = memory.toString();
}

function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

function calculate() {
    try {
        let expression = display.value.replace('Math.PI', Math.PI);
        if (expression.includes('factorial(')) {
            expression = expression.replace(/factorial\((\d+)\)/g, (match, num) => factorial(parseInt(num)));
        }
        display.value = eval(expression) || '0';
    } catch (error) {
        display.value = 'Error';
        setTimeout(clearDisplay, 1000);
    }
}

// Allow keyboard input
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '(' || key === ')') {
        appendToDisplay(key);
    } else if (key === 'Enter') {
        calculate();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});