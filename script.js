const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let current = "0";
let previous = "";
let operator = null;
let resetCurrent = false;

function updateDisplay() {
  currentDisplay.textContent = current;
  previousDisplay.textContent = previous && operator
    ? `${previous} ${operator}`
    : "";
}

function addNumber(number) {
  if (current === "Error" || resetCurrent) {
    current = number;
    resetCurrent = false;
  } else {
    current = current === "0" ? number : current + number;
  }
  updateDisplay();
}

function addDecimal() {
  if (current === "Error" || resetCurrent) {
    current = "0.";
    resetCurrent = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (current === "Error") return;

  if (operator && !resetCurrent) {
    calculate();
  }

  previous = current;
  operator = op;
  resetCurrent = true;
  updateDisplay();
}

function calculate() {
  if (!operator || previous === "") return;

  const a = Number(previous);
  const b = Number(current);
  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      result = b === 0 ? "Error" : a / b;
      break;
  }

  if (result !== "Error") {
    result = Number(result.toPrecision(12));
    current = String(result);
  } else {
    current = "Error";
  }

  previous = "";
  operator = null;
  resetCurrent = true;
  updateDisplay();
}

function clearCalculator() {
  current = "0";
  previous = "";
  operator = null;
  resetCurrent = false;
  updateDisplay();
}

function deleteNumber() {
  if (current === "Error" || resetCurrent) {
    current = "0";
    resetCurrent = false;
  } else {
    current = current.length > 1 ? current.slice(0, -1) : "0";
  }
  updateDisplay();
}

function percent() {
  if (current !== "Error") {
    current = String(Number(current) / 100);
    updateDisplay();
  }
}

document.querySelector(".buttons").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "number") addNumber(value);
  if (action === "decimal") addDecimal();
  if (action === "operator") chooseOperator(value);
  if (action === "equals") calculate();
  if (action === "clear") clearCalculator();
  if (action === "delete") deleteNumber();
  if (action === "percent") percent();
});

// Keyboard support
document.addEventListener("keydown", (event) => {
  if (event.key >= "0" && event.key <= "9") addNumber(event.key);
  if (event.key === ".") addDecimal();

  if (["+", "-", "*", "/"].includes(event.key)) {
    chooseOperator(event.key);
  }

  if (event.key === "Enter" || event.key === "=") calculate();
  if (event.key === "Backspace") deleteNumber();
  if (event.key === "Escape") clearCalculator();
});

// Percent button
document.querySelector('[data-value="%"]').addEventListener("click", percent);

updateDisplay();