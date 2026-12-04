# Stand-Alone Scientific & Currency Calculator

A lightweight, offline-capable web calculator built as a **Stage 3 Software Engineering** group project at **Koya University (Faculty of Science & Health, Department of Computer Science)**, supervised by **Dr. Darwn Ali**.

Beyond standard arithmetic and inline scientific math, the calculator features an offline **Iraqi Dinar (IQD) ⇄ US Dollar (USD) Bazaar Currency Converter** configured at a local market rate (`1 USD = 1,700 IQD`) and demonstrates software engineering principles from **Chapters 1, 2, and 4**.

### Project Team

1. **Zhiar Muhammad** _(Team Leader)_
2. **Payam Muhammad**
3. **Muhammad Soran**
4. **Aland Raqib**
5. **Hewr Bahram**

---

## Folder Structure & What to Expect From Each File

| File / Folder                                              | Purpose & What You Will Find Inside                                                                                                                                                                                                                                                                                                                                                                                                        |
| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`Software & Code/`**                                     | Contains the complete runnable calculator web application (runs offline with zero setup, frameworks, or database).                                                                                                                                                                                                                                                                                                                         |
| └─ [`index.html`](Software%20%26%20Code/index.html)        | **Application Structure (77 lines):** Defines the header (`IQD ⇄ USD` toggle button), dual screen (`#top-display` equation bar + `#display` answer), collapsible currency panel, 5×2 scientific keypad, and 4-column arithmetic keypad.                                                                                                                                                                                                    |
| └─ [`style.css`](Software%20%26%20Code/style.css)          | **Visual Design (166 lines):** Centered `330px` dark-slate card layout (`#1e293b` on `#0f172a`), responsive CSS Grids, and color-coded button roles (slate utility keys, blue operators, emerald `=`, teal currency controls).                                                                                                                                                                                                             |
| └─ [`script.js`](Software%20%26%20Code/script.js)          | **Calculator Engine (209 lines):** Plain ES6 JavaScript organized in 5 numbered sections from easiest visible actions to helpers (`solveMath()`, `sinDeg()`, `cosDeg()`, `closeBrackets()`, `showAnswer()`, currency conversion, and physical keyboard listeners).                                                                                                                                                                         |
| [`Software_Report.docx`](Software_Report.docx)             | **Complete Project Report (Word Document):** Full academic report for Koya University documenting how Chapters 1, 2, and 4 guided process selection (Incremental + Prototyping + Refactoring), ethics/competence, User/System Requirements (SRS), verifiable NFRs, tabular rules, scenarios, Use Case diagrams, Change Management decisions (including removing an inaccurate live API), and `13 / 13` automated Node verification checks. |
| [`Software_Presentation.pptx`](Software_Presentation.pptx) | **12-Slide Widescreen Presentation (PowerPoint):** Visual summary of the calculator UI, process increments, architecture, SRS, change log, and test results, including **built-in Speaker Notes** on every slide organized across all five presenters for live defense and Q&A.                                                                                                                                                            |
| [`README.md`](README.md)                                   | **This Documentation File:** Step-by-step usage instructions, keyboard shortcuts, and guide to every file in the project folder.                                                                                                                                                                                                                                                                                                           |

---

## How to Run the Software

1. Open the **`Software & Code`** folder.
2. Double-click **`index.html`** to launch it in any modern web browser (Chrome, Edge, Firefox, Safari).
3. No installation, build step, server, or internet connection is required—the app runs **100% offline** as a stand-alone browser tool.

---

## How to Use the Calculator

### 1. Basic Arithmetic

- Use digits **`0–9`**, decimal point **`.`**, and operators **`+`**, **`−`**, **`×`**, **`÷`**.
- Standard operator precedence applies automatically (for example, `7 + 3 × 2` evaluates to `13`).
- Press **`=`** (or **`Enter`**) to evaluate: the full equation moves to the smaller upper display line, and the rounded answer appears cleanly on the main line (floating-point artifacts like `0.1 + 0.2` display cleanly as `0.3`).
- **Negative Numbers:** From `"0"`, press **`−`** then a number to enter negative values directly (e.g., `−6 + 2 = -4`).
- **Chaining After `=`:** Typing an operator (`+`, `−`, `×`, `÷`, `^`), `²`, or `%` immediately continues with your previous answer; typing a digit starts a fresh calculation.

### 2. Complex Scientific Operations

All scientific functions stay visible above the main keypad for one-click inline equations (for example, `5 + sin(30)` or `3² + 4²`):

- **`√x`** (`√(`) — Square root
- **`x²`** (`²`) — Square
- **`xʸ`** (`^`) — Power / exponentiation
- **`(`** / **`)`** — Parentheses _(unclosed right brackets are added automatically when pressing `=`)_
- **`sin`** (`sin(`) / **`cos`** (`cos(`) — Trigonometry calculated in **degrees** (e.g., `sin(30)` → `0.5`)
- **`log`** (`log(`) — Base-10 logarithm
- **`π`** — Pi constant (`Math.PI`)
- **`%`** — Percentage (`÷ 100`)

> **Smart Input Helpers:** Typing `(`, `sin(`, `cos(`, `log(`, `√(`, or `π` right after a number, `)`, `π`, `²`, or `%` automatically inserts `×` (e.g., `5sin(30)` becomes `5×sin(30)`).

### 3. Special Feature: IQD ⇄ USD Bazaar Currency Converter

1. Click the **`IQD ⇄ USD`** pill button in the top-right header to open or hide the currency panel.
2. Type any number or arithmetic expression on screen (e.g., `17000` or `10000+7000`).
3. Click **`IQD → USD`** to convert Iraqi Dinars to US Dollars at the local bazaar rate (`1 USD = 1,700 IQD`), or click **`USD → IQD`** to convert US Dollars back into Iraqi Dinars (`25` → `42500`).

> **Why an Offline Rate?** Free online exchange APIs return official interbank rates (`~1,515 IQD`) rather than actual Iraqi bazaar market prices (`~1,700 IQD`). Using a fixed offline bazaar constant guarantees accurate everyday conversions without an internet connection.

### 4. Editing & Error Handling

- **`DEL`:** Removes the last character—or deletes an entire function token (`sin(`, `cos(`, `log(`, `√(`) at once so broken text is never left behind.
- **`C`:** Clears both the upper equation display and main screen back to `"0"`.
- **Safe `"Error"` Display:** Invalid math such as `9 ÷ 0`, `√(−9)`, or incomplete expressions (`5+`) displays **`Error`** cleanly instead of crashing. Press **`C`**, **`DEL`**, **`Escape`**, or any digit to continue immediately.

---

## Keyboard Shortcuts

| Key                | Calculator Action                                                                            |
| :----------------- | :------------------------------------------------------------------------------------------- |
| `0` – `9` and `.`  | Enter digits and decimal point                                                               |
| `+`, `-`, `*`, `/` | Add (`+`), Subtract (`−`), Multiply (`×`), Divide (`÷`) _(blocks browser quick-find on `/`)_ |
| `(`, `)`, `^`, `%` | Brackets, exponentiation, percentage                                                         |
| `Enter` or `=`     | Calculate result (`=`)                                                                       |
| `Backspace`        | Delete last digit or whole function (`DEL`)                                                  |
| `Escape`           | Clear everything (`C`)                                                                       |
