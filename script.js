const display = document.getElementById("numero");
const botaoIncrementar = document.getElementById("atribuir");
const botaoLimpar = document.getElementById("limpar");
const botaoDiminuir = document.getElementById("subtrair");
const input1 = document.getElementById("num1");
const input2 = document.getElementById("num2");
const botaoSomar = document.getElementById("somar");
const display2 = document.getElementById("resultado");



let contador = 0;

botaoIncrementar.addEventListener("click", () => {
    contador++;
    display.innerText = contador;
    console.log(contador);
});  // add função de evento, que no caso: evento click
//() =>{} arrow fuction

botaoLimpar.addEventListener("click", () => {
    contador = 0;
    display.innerText = contador;
    console.log(contador);
});

botaoDiminuir.addEventListener("click", () => {
    contador--;
    display.innerText = contador;
    console.log(contador);
})

// contador = 0; com apena 1 = ele atribui um valor.
// contador == 0; aqui ele compara.
// contador === 0; também compara.

botaoSomar.addEventListener("click", () => {
    const result = Number(input1.value) + Number(input2.value);
    display2.innerText = result;
    debugger; // conferir se pegou o numero
    console.log(result);
});
