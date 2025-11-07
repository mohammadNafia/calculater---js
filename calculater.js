const resultDisplay = document.getElementById("result");
const resultHistory = document.getElementById("resulthistory_h");
const previousValueB = document.getElementById("previous");
resultDisplay.textContent = "0";
let currentValue = "";
let previousValue = "";
let operation = null;
previousValueB.innerHTML = previousValue;
// start with empty history
resultHistory.textContent = "";
function calculate(num1, num2, op) {
  const a = parseFloat(num1);
  const b = num2 ? parseFloat(num2) : 0; // Safe handling of empty string

  switch (op) {
    case "√":
      return Math.sqrt(a);
    case "x²":
      return a ** 2; // Added x²
  }
}
document.addEventListener("keydown", function (event) {
  const key = event.key;

  // Numbers 0-9
  if (key >= "0" && key <= "9") {
    handleButtonPress(key);
  }
  // Operators
  else if (key === "+") {
    handleButtonPress("+");
  } else if (key === "-") {
    handleButtonPress("-");
  } else if (key === "*") {
    handleButtonPress("×"); // Map * to ×
  } else if (key === "/") {
    event.preventDefault(); // Prevent browser search
    handleButtonPress("÷"); // Map / to ÷
  } else if (key === ".") {
    handleButtonPress(".");
  } else if (key === "Enter") {
    handleButtonPress("=");
  } else if (key === "Escape") {
    handleButtonPress("C");
  } else if (key === "Backspace") {
    handleBackspace();
  }
});

function handleButtonPress(value) {
  if (value === "C") {
    currentValue = "";
    previousValue = "";
    operation = null;
    updateDisplay("0");
    resultHistory.textContent = "";
  } else if (value === "←") {
    currentValue = currentValue.slice(0, -1);
    updateDisplay(currentValue);
  } else if (value === "=") {
    if (previousValue !== "" && operation && currentValue !== "") {
      const result = calculate(previousValue, currentValue, operation);
      resultHistory.textContent = `${previousValue} ${operation} ${currentValue} =`;
      updateDisplay(result);
      currentValue = result.toString();
      previousValue = "";
      operation = null;
    }
  } else if (["+", "-", "×", "÷", "√", "(", ")", "X2"].includes(value)) {
    // Handle unary operators immediately (√ and X2)
    if (value === "√" || value === "X2") {
      const target = currentValue !== "" ? currentValue : previousValue;
      if (target !== "") {
        const res = calculate(target, null, value);
        resultHistory.textContent = `${value}(${target}) =`;
        updateDisplay(res);
        currentValue = String(res);
        previousValue = "";
        operation = null;
      }
    } else {
      if (currentValue !== "") {
        previousValue = currentValue;
        currentValue = "";
        operation = value;
        resultHistory.textContent = `${previousValue} ${operation}`;
      }
    }
  } else {
    if (value === "." && currentValue.includes(".")) {
      return;
    }
    currentValue += value;
    updateDisplay(currentValue);
    if (previousValue !== "" && operation) {
      resultHistory.textContent = `${previousValue} ${operation} ${currentValue}`;
    }
  }
}

function calculate(num1, num2, op) {
  const a = parseFloat(num1);

  if (op === "√") {
    return Math.sqrt(a);
  } else if (op === "X2") {
    return Math.pow(a, 2);
  } else {
    const b = num2 ? parseFloat(num2) : 0;
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b === 0 ? "Error" : a / b;

      case "%":
        return a % b;

      default:
        return "Error";
    }
  }
}

function updateDisplay(value) {
  resultDisplay.textContent = String(value);
}
