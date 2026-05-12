// Dados dos jogadores
let jogadores = [
    { nome: "João", pontos: 0 },
    { nome: "Maria", pontos: 0 },
    { nome: "Carlos", pontos: 0 },
    { nome: "Ana", pontos: 0 }
];

// Função para atualizar a lista na tela
function atualizarRanking() {
    const lista = document.getElementById("lista-jogadores");
    lista.innerHTML = "";
    
    // Ordena por pontos (maior para menor)
    const ordenados = [...jogadores].sort((a, b) => b.pontos - a.pontos);
    
    for (let i = 0; i < ordenados.length; i++) {
        const jogador = ordenados[i];
        const div = document.createElement("div");
        div.className = "jogador";
        div.innerHTML = `
            <div class="jogador-info">
                <span class="nome">${jogador.nome}</span>
                <span class="pontos">${jogador.pontos} pts</span>
            </div>
            <div class="acoes">
                <button onclick="adicionarPontos('${jogador.nome}')">+1</button>
                <button onclick="removerPontos('${jogador.nome}')">-1</button>
            </div>
        `;
        lista.appendChild(div);
    }
}

// Adicionar ponto
function adicionarPontos(nome) {
    const jogador = jogadores.find(j => j.nome === nome);
    if (jogador) {
        jogador.pontos++;
        atualizarRanking();
    }
}

// Remover ponto
function removerPontos(nome) {
    const jogador = jogadores.find(j => j.nome === nome);
    if (jogador && jogador.pontos > 0) {
        jogador.pontos--;
        atualizarRanking();
    }
}

// Resetar todos os pontos
function resetarPontos() {
    for (let i = 0; i < jogadores.length; i++) {
        jogadores[i].pontos = 0;
    }
    atualizarRanking();
}

// Evento do botão reset
document.getElementById("resetar").addEventListener("click", resetarPontos);

// Inicializar o ranking
atualizarRanking();