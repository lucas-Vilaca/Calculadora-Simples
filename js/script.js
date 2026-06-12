const display = document.getElementById('display')
//Mostra Digitos no Display
function tela(digito) {
    display.value += digito
}
// Clear Entry / Limpar o ultimo digito
function ce() {
    display.value = display.value.substr(0, display.value.length - 1)
}
// AC All clear / Limpar tudo
function ac() {
    display.value = ''
}
//Mostra o resultado
function resultado() {
    display.value = eval(display.value)
}