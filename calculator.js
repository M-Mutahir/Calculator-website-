let display = document.getElementById('display');
let currentInput = '';
let resetNext = false;

function appendValue(value) {
  if (resetNext) {
    currentInput = '';
    resetNext = false;
  }

  const lastChar = currentInput.slice(-1);

  if (['+', '-', '*', '/'].includes(lastChar) && ['+', '-', '*', '/'].includes(value)) {
    return;
  }
  const parts = currentInput.split(/[\+\-\*\/]/);
  const currentPart = parts[parts.length - 1];
  if (value === '.' && currentPart.includes('.')) return;

  currentInput += value;
  display.textContent = currentInput;
}

function clearDisplay() {
  currentInput = '';
  display.textContent = '0';
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  display.textContent = currentInput || '0';
}

function calculate() {
  try {
    let expression = currentInput.replace(/%/g, '/100');
    const result = Function(`"use strict"; return (${expression})`)();

    if (isNaN(result) || !isFinite(result)) throw new Error('Invalid');

    currentInput = result.toString();
    display.textContent = formatNumber(result);
    resetNext = true;
  } catch {
    display.textContent = 'Error';
    currentInput = '';
  }
}

function formatNumber(num) {
  if (Number.isInteger(num)) return num;
  return parseFloat(num.toFixed(8));
}

document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (!isNaN(key)) {
    appendValue(key);
  } else if (['+', '-', '*', '/'].includes(key)) {
    appendValue(key);
  } else if (key === '.') {
    appendValue('.');
  } else if (key === '%') {
    appendValue('%');
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});
