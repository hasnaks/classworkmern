function convertTemp() {
    let temp = parseFloat(document.getElementById("temp").value);
    let type = document.getElementById("type").value;
    let result;

    if (type === "CtoF") {
        result = (temp * 9/5) + 32;
        document.getElementById("tempResult").textContent = temp + "°C = " + result.toFixed(2) + "°F";
    } else {
        result = (temp - 32) * 5/9;
        document.getElementById("tempResult").textContent = temp + "°F = " + result.toFixed(2) + "°C";
    }
}
