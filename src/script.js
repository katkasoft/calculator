const buttons = document.querySelectorAll('.functional-button, .number-button');
const display = document.getElementById('value');
var expr = "";
var allowedKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '(', ')', '%', '+', '-', '=', '.', ',', '*', '/', 'Backspace']

function buttonClick(buttonText) {
    if (buttonText === '=') {
        try {
            var evaluated = eval(expr)
            expr = evaluated.toString()
            if (evaluated === Infinity) {
                display.innerText = "error";
            } else {
                display.innerText = evaluated;
            }
        } catch (error) {
            display.innerText = "error";
        }
    } else if (buttonText === '⌫') {
        if (display.innerText.length === 1) {
            display.innerText = '0';
            expr = "";
        } else {
            display.innerText = display.innerText.slice(0, -1);
            expr = expr.slice(0, -1);
        }
    } else {
        if (display.innerText === '0' || display.innerText === "error") {
            display.innerText = buttonText;
        } else {
            display.innerText += buttonText;
        }
        if (buttonText === "÷") expr += "/";
        else if (buttonText === "×") expr += "*";
        else expr += buttonText;
    }
}

buttons.forEach(button => {
    button.addEventListener('click', function() {
        buttonClick(this.textContent);
    })
})

document.addEventListener('keydown', (event) => {
    var key = event.key;
    if (allowedKeys.includes(key)) {
        if (key === "*") buttonClick("×");
        else if (key === "/") buttonClick("÷");
        else if (key === ",") buttonClick(".");
        else if (key === "Backspace") buttonClick("⌫");
        else buttonClick(key);
    }
})