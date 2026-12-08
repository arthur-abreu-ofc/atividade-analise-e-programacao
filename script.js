function calcularMedia() {
let nome = document.getElementById("nome").value.trim();

let nota1 = Number(document.getElementById("nota1").value);
let nota2 = Number(document.getElementById("nota2").value);
let nota3 = Number(document.getElementById("nota3").value);

let media = (nota1 + nota2 + nota3) / 3;

let situacao;
if (media >= 7) {
    situacao = "Aprovado";
} else if (media >= 5) {
    situacao = "Recuperação";
} else {
    situacao = "Reprovado";
}

document.getElementById("resultado").innerText =
    "Nome: " + nome + " | Média: " + media.toFixed(1) + " | " + situacao;
}

document.getElementById("botao").addEventListener("click", calcularMedia);
