const first = document.getElementById('first');
const second = document.getElementById('second');
const result = document.getElementById('result');
const explanation = document.getElementById('explanation');
function calculate(operation) {
  if (first.value.trim() === '' || second.value.trim() === '') {
    result.textContent = '—'; explanation.textContent = 'Please enter both numbers first.'; return;
  }
  const a = Number(first.value), b = Number(second.value);
  let answer, symbol;
  switch (operation) {
    case 'add': answer = a + b; symbol = '+'; break;
    case 'subtract': answer = a - b; symbol = '−'; break;
    case 'multiply': answer = a * b; symbol = '×'; break;
    case 'divide':
      if (b === 0) { result.textContent = 'Cannot divide by zero'; explanation.textContent = 'Choose a non-zero second number.'; return; }
      answer = a / b; symbol = '÷'; break;
  }
  result.textContent = Number.isFinite(answer) ? Number(answer.toPrecision(10)).toString() : 'Invalid result';
  explanation.textContent = `${a} ${symbol} ${b} = ${result.textContent}`;
}
document.querySelectorAll('[data-op]').forEach(button => button.addEventListener('click', () => calculate(button.dataset.op)));
document.getElementById('clear').addEventListener('click', () => { first.value = ''; second.value = ''; result.textContent = '—'; explanation.textContent = 'Choose an operation to calculate.'; });
