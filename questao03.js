// 1.
function cadastrarUsuario() {
    
    // 2.
    let nome = document.getElementById("nome").value;
    let dataNasc = document.getElementById("dataNasc").value;
    let rua = document.getElementById("rua").value;
    let numero = document.getElementById("numero").value;
    let cidade = document.getElementById("cidade").value;
    let uf = document.getElementById("uf").value;

    // 3.
    let frase = `${nome} nasceu no dia ${dataNasc} e mora na rua ${rua}, número ${numero}, na cidade ${cidade} do estado ${uf}.`;

    // 4.
    let resultado = document.getElementById("resultado");

    // 5.
    resultado.innerText = frase;

    // 6.
    resultado.style.color = "green";
    resultado.style.fontSize = "24px";
}