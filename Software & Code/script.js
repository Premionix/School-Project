// 1. Setup & Memory
const topDisplay = document.getElementById("top-display");
const display = document.getElementById("display");

const dollarRate = 1700; // 1 USD = 1,700 IQD
let justCalculated = false; // True right after pressing = or IQD → USD

// 2. Easy Visible Buttons (Currency Panel & Clear)
// Shows or hides the currency box and highlights the top button
function toggleCurrency() {
  const panel = document.getElementById("currency-panel");
  const button = document.getElementById("curr-btn");
  panel.classList.toggle("hidden");
  button.classList.toggle("active");
}

// Resets the screen and top equation back to 0
function clearDisplay() {
  topDisplay.textContent = "";
  display.textContent = "0";
  justCalculated = false;
}

// Removes the last character, or resets if "Error" or a finished answer is showing
function deleteLast() {
  if (display.textContent === "Error" || justCalculated === true) {
    clearDisplay();
    return;
  }

  // Delete whole inline functions like "sin(" at once instead of leaving "si"
  const funcs = ["sin(", "cos(", "log(", "√("];
  for (let fn of funcs) {
    if (display.textContent.endsWith(fn)) {
      display.textContent = display.textContent.slice(0, -fn.length);
      if (display.textContent === "") {
        display.textContent = "0";
      }
      return;
    }
  }

  display.textContent = display.textContent.slice(0, -1);

  if (display.textContent === "") {
    display.textContent = "0";
  }
}

// 3. Typing onto the Screen
function addToScreen(value) {
  if (display.textContent === "Error") {
    clearDisplay();
  }

  // After "=": operators, ², and % continue with the answer; numbers start fresh
  if (justCalculated === true) {
    topDisplay.textContent = "";
    justCalculated = false;
    if (isOperator(value) === false && value !== "²" && value !== "%") {
      display.textContent = "0";
    }
  }

  let lastChar = display.textContent.slice(-1);

  // Handle +, −, ×, ÷, ^ (allow starting negative "−", or swap double operators)
  if (isOperator(value) === true) {
    if (display.textContent === "0" && value === "−") {
      display.textContent = "−";
    } else if (isOperator(lastChar) === true) {
      if (display.textContent.length > 1) {
        display.textContent = display.textContent.slice(0, -1) + value;
      }
    } else {
      display.textContent += value;
    }
    return;
  }

  // Auto-insert "×" before "(", "sin(", or "π" after a number, ")", "π", "²", or "%"
  if ((value.endsWith("(") || value === "π") && display.textContent !== "0") {
    if (
      (lastChar >= "0" && lastChar <= "9") ||
      lastChar === ")" ||
      lastChar === "π" ||
      lastChar === "²" ||
      lastChar === "%"
    ) {
      display.textContent += "×";
    }
  }

  // Keep starting "0" before ".", "²", or "%" (e.g. "0.5"), otherwise replace "0"
  let keepZero = value === "." || value === "²" || value === "%";
  if (display.textContent === "0" && keepZero === false) {
    display.textContent = value;
  } else {
    display.textContent += value;
  }
}

// 4. Solving Math (= and Currency)
// Solves the equation on screen when "=" is pressed
function calculate() {
  let equation = closeBrackets(display.textContent);
  showAnswer(equation + " =", solveMath(equation));
}

// Solves the screen first, then converts between IQD and USD
function convertCurrency(direction) {
  let amount = solveMath(display.textContent);

  if (direction === "toUSD") {
    showAnswer(amount + " IQD → USD =", amount / dollarRate);
  } else {
    showAnswer("$" + amount + " → IQD =", amount * dollarRate);
  }
}

// 5. Helpers & Keyboard (Hardest)
// Checks if a character is one of the 5 math operators
function isOperator(text) {
  return (
    text === "+" || text === "−" || text === "×" || text === "÷" || text === "^"
  );
}

// Converts degrees to radians because JavaScript's Math.sin/cos expects radians
function sinDeg(deg) {
  return Math.sin((deg * Math.PI) / 180);
}

function cosDeg(deg) {
  return Math.cos((deg * Math.PI) / 180);
}

// Auto-closes missing ")" so sin(30 works even if the user forgets ")"
function closeBrackets(text) {
  let openCount = text.split("(").length - 1;
  let closeCount = text.split(")").length - 1;
  while (openCount > closeCount) {
    text += ")";
    closeCount++;
  }
  return text;
}

// Changes screen symbols into JavaScript math and runs eval() safely
function solveMath(text) {
  let code = closeBrackets(text)
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replaceAll("^", "**")
    .replaceAll("²", "**2")
    .replaceAll("%", "/100")
    .replaceAll("π", "Math.PI")
    .replaceAll("√(", "Math.sqrt(")
    .replaceAll("sin(", "sinDeg(")
    .replaceAll("cos(", "cosDeg(")
    .replaceAll("log(", "Math.log10(");

  // try/catch returns NaN instead of crashing on broken input like "5+"
  try {
    return eval(code);
  } catch (error) {
    return NaN;
  }
}

// Shows "Error" for invalid math (÷ 0, √−, log 0) or rounds away float bugs (0.1 + 0.2)
function showAnswer(label, result) {
  topDisplay.textContent = label;
  if (isFinite(result) === false) {
    display.textContent = "Error";
    justCalculated = false;
  } else {
    // toFixed(6) + Number() keeps up to 6 decimals and removes extra zeros
    display.textContent = String(Number(result.toFixed(6)));
    justCalculated = true;
  }
}

// Lets users type on their keyboard (opMap translates keyboard keys to screen symbols)
document.addEventListener("keydown", function (event) {
  const opMap = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  if (
    (event.key >= "0" && event.key <= "9") ||
    event.key === "." ||
    event.key === "(" ||
    event.key === ")" ||
    event.key === "^" ||
    event.key === "%"
  ) {
    addToScreen(event.key);
  } else if (opMap[event.key]) {
    event.preventDefault(); // Stops "/" from opening browser search
    addToScreen(opMap[event.key]);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault(); // Stops Enter from re-clicking the last focused button
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
