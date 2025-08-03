let display = document.getElementById('display');
let current = '';

function press(val) {
    if (val === '×') val = '*';
    if (val === '÷') val = '/';
    current += val;
    display.value = current;
}

function clearDisplay() {
    current = '';
    display.value = '';
}

function calculate() {
    try {
        let result = eval(current);
        display.value = result;
        current = result.toString();
    } catch {
        display.value = 'Erro!';
        current = '';
    }
}
