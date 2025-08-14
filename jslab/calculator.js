function calculate(a, b, operation) {
    if (operation === "add") {
        return a + b;
    } else if (operation === "sub") {
        return a - b;
    } else if (operation === "mul") {
        return a * b;
    } else if (operation === "div") {
        if (b === 0) return "Error: Division by zero";
        return a / b;
    } else {
        return "Invalid operation";
    }
}

function performCalculation() {
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    let operation = document.getElementById("operation").value;

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("result").textContent = "Please enter valid numbers.";
        return;
    }

    let result = calculate(a, b, operation);
    document.getElementById("result").textContent = result;
}
