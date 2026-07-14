let current = "", prev = "", operator = null, reset = false;
const disp = document.getElementById("display");
const hist = document.getElementById("history");

function num(v) {
    if (reset) { current = ""; reset = false; }
    if (v === "." && current.includes(".")) return;
    current = (current === "0" && v !== ".") ? v : current + v;
    disp.value = current;
}

function setOp(op) {
    if (operator && !reset) calc();
    if (!current && !prev) return;
    prev = current || prev;
    operator = op;
    hist.innerText = `${prev} ${op === '*' ? '×' : op === '/' ? '÷' : op}`;
    reset = true;
}

function calc() {
    if (!operator || reset || !current) return;
    let p = parseFloat(prev), c = parseFloat(current), res = 0;
    
    switch (operator) {
        case "+": res = p + c; break;
        case "-": res = p - c; break;
        case "*": res = p * c; break;
        case "/": res = c === 0 ? "Error" : p / c; break;
    }
    
    hist.innerText += ` ${current} =`;
    disp.value = typeof res === "number" ? Math.round(res * 100000) / 100000 : res;
    current = disp.value;
    prev = "";
    operator = null;
    reset = true;
}

function clearAll() {
    current = ""; prev = ""; operator = null; reset = false;
    disp.value = "0"; hist.innerText = "";
}

function backspace() {
    if (reset) return;
    current = current.toString().slice(0, -1);
    disp.value = current || "0";
}