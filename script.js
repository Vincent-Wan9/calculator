// =====================
// STATE
// =====================
const state = {
    first: '',
    second: '',
    operator: '',
    result: null,
};

const display = document.querySelector('#display');

// =====================
// CORE LOGIC
// =====================
function operate(op, a, b) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? 'Error' : a / b;
        default: return null;
    }
}

// =====================
// DISPLAY
// =====================
function updateDisplay() {
    if (state.result === 'Error') {
        display.value = 'Error';
        resetState();
        return;
    }

    if (!state.operator) {
        display.value = state.first || '0';
    } else if (!state.second) {
        display.value = `${state.first} ${state.operator}`;
    } else {
        display.value = `${state.first} ${state.operator} ${state.second}`;
    }
}

// =====================
// RESET
// =====================
function resetState() {
    state.first = '';
    state.second = '';
    state.operator = '';
    state.result = null;
}

// =====================
// HANDLERS
// =====================
function handleDigit(value) {
    if (!state.operator) {
        state.first += value;
    } else {
        state.second += value;
    }
    updateDisplay();
}

function handleOperator(value) {
    if (!state.first) return;

    if (state.second) {
        handleEquals();
    }

    state.operator = value;
    updateDisplay();
}

function handleDecimal() {
    if (!state.operator) {
        if (!state.first.includes('.')) {
            state.first += '.';
        }
    } else {
        if (!state.second.includes('.')) {
            state.second += '.';
        }
    }
    updateDisplay();
}

function handleEquals() {
    if (!state.first || !state.second) return;

    const a = Number(state.first);
    const b = Number(state.second);

    const result = operate(state.operator, a, b);

    state.first = String(result);
    state.second = '';
    state.operator = '';
    state.result = result;

    updateDisplay();
}

// =====================
// EVENT DELEGATION
// =====================
document.querySelector('.buttons').addEventListener('click', (e) => {
    const btn = e.target;
    if (!btn.dataset.type) return;

    const type = btn.dataset.type;
    const value = btn.dataset.value;

    switch (type) {
        case 'digit':
            handleDigit(value);
            break;
        case 'operator':
            handleOperator(value);
            break;
        case 'decimal':
            handleDecimal();
            break;
        case 'equals':
            handleEquals();
            break;
        case 'clear':
            resetState();
            updateDisplay();
            break;
    }
});