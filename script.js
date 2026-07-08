// Resumo diário
let resumo = {
    calorias: 0,
    proteinas: 0,
    carboidratos: 0,
    gorduras: 0
};

// Lista de alimentos registrados
let alimentos = [];

// Elementos da página
const nomeInput = document.getElementById("nome");
const quantidadeInput = document.getElementById("quantidade");
const botaoAdicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista-alimentos");

// Atualiza os números do resumo
function atualizarResumo() {
    document.getElementById("calorias").textContent = resumo.calorias;
    document.getElementById("proteinas").textContent = resumo.proteinas;
    document.getElementById("carboidratos").textContent = resumo.carboidratos;
    document.getElementById("gorduras").textContent = resumo.gorduras;
}

// Adiciona um alimento à lista
function adicionarAlimento() {

    const nome = nomeInput.value.trim();
    const quantidade = quantidadeInput.value;

    if (nome === "" || quantidade === "") {
        alert("Preencha o nome e a quantidade.");
        return;
    }

    alimentos.push({
        nome,
        quantidade
    });

    const item = document.createElement("li");
    item.textContent = `${nome} - ${quantidade} g`;

    lista.appendChild(item);

    nomeInput.value = "";
    quantidadeInput.value = "";

    nomeInput.focus();
}

// Clique no botão
botaoAdicionar.addEventListener("click", adicionarAlimento);

// Pressionar Enter
quantidadeInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        adicionarAlimento();
    }
});

// Inicializa a tela
atualizarResumo();

// Registrar o Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("service-worker.js")
            .then(() => console.log("Service Worker registrado!"))
            .catch(err => console.log(err));
    });
}
