
// 1.
function inserirTitulo() {
    
    // 2.
    let input = document.getElementById("txt-titulo");
    let textoDigitado = input.value;

    // 3. 
    let titulo = document.getElementById("titulo");

    // 4. 
    titulo.innerText = textoDigitado;

    // 5. 
    titulo.style.color = "blue";
}