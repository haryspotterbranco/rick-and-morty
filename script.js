let pontuacao = 0;
let personagemCorreto = null;

// Função para gerar IDs aleatórios (a API possui 826 personagens)
function gerarIdsAleatorios(quantidade, max) {
    const ids = new Set();
    while (ids.size < quantidade) {
        ids.add(Math.floor(Math.random() * max) + 1);
    }
    return Array.from(ids);
}

// Função principal que consome a API e monta a rodada
async function carregarRodada() {
    const feedback = document.getElementById('feedback');
    const btnProximo = document.getElementById('btn-proximo');
    const opcoesContainer = document.getElementById('opcoes');
    
    feedback.textContent = '';
    btnProximo.style.display = 'none';
    opcoesContainer.innerHTML = 'Carregando portal...';

    // Sorteia 4 IDs diferentes para buscar 4 personagens de uma vez
    const ids = gerarIdsAleatorios(4, 826);
    const url = `https://rickandmortyapi.com/api/character/${ids.join(',')}`;

    try {
        // CHAMADA DA API AQUI:
        const resposta = await fetch(url);
        const personagens = await resposta.json();

        // Escolhe um dos 4 como a resposta certa
        personagemCorreto = personagens[Math.floor(Math.random() * personagens.length)];

        // Atualiza a tela com os dados do personagem sorteado
        document.getElementById('personagem-img').src = personagemCorreto.image;
        document.getElementById('status').textContent = personagemCorreto.status;
        document.getElementById('especie').textContent = personagemCorreto.species;
        document.getElementById('origem').textContent = personagemCorreto.origin.name;

        // Cria os botões de resposta
        opcoesContainer.innerHTML = '';
        personagens.forEach(personagem => {
            const botao = document.createElement('button');
            botao.textContent = personagem.name;
            botao.classList.add('opcao-btn');
            botao.onclick = () => verificarResposta(personagem.id, botao);
            opcoesContainer.appendChild(botao);
        });

    } catch (erro) {
        opcoesContainer.innerHTML = 'Erro ao conectar com a API. Tente novamente.';
        console.error('Erro na requisição:', erro);
    }
}

function verificarResposta(idEscolhido, botaoClicado) {
    const botoes = document.querySelectorAll('.opcao-btn');
    const feedback = document.getElementById('feedback');
    const btnProximo = document.getElementById('btn-proximo');

    // Desabilita todos os botões após o clique
    botoes.forEach(btn => btn.disabled = true);

    if (idEscolhido === personagemCorreto.id) {
        pontuacao += 10;
        document.getElementById('pontos').textContent = pontuacao;
        botaoClicado.style.backgroundColor = '#97ce4c';
        botaoClicado.style.color = '#1e2124';
        feedback.textContent = 'Wubba Lubba Dub-Dub! Você acertou!';
        feedback.style.color = '#97ce4c';
    } else {
        botaoClicado.style.backgroundColor = '#e74c3c';
        feedback.textContent = `Errou! O personagem era ${personagemCorreto.name}.`;
        feedback.style.color = '#e74c3c';
    }

    btnProximo.style.display = 'block';
}

// Inicia o jogo ao carregar a página
carregarRodada();