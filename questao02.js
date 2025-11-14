// 1.
function mudarForma() {
    
    // 2.
    let forma = document.getElementById("forma");
    let botao = document.getElementById("btn-forma");

    // 3.
    if (forma.style.borderRadius !== "0%") {
        forma.style.borderRadius = "0%";
        botao.innerText = "Retornar forma original";
    } else {
        forma.style.borderRadius = "50%";
        botao.innerText = "Mudar forma";
    }
}