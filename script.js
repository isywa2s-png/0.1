/**
 * SISTEMA OPERACIONAL ROMÂNTICO - VERSÃO 0.3 (FINAL)
 * Desenvolvido por: Davi
 * Para: Ana (A hacker mais linda do mundo)
 */

// 1. DEFINIÇÃO DAS FASES (7 ETAPAS)
const fases = [
    {
        nivel: "FÁCIL",
        classe: "nivel-facil",
        pergunta: "Qual foi o primeiro lugar que a gente se viu?",
        resposta: "padaria",
        mensagemSucesso: "Inesquecível... ❤️"
    },
    {
        nivel: "FÁCIL",
        classe: "nivel-facil",
        pergunta: "Qual foi o presente que ambos ganharam no 0.1?",
        resposta: "camisa de futebol e naninha",
        mensagemSucesso: "Os melhores presentes! ❤️"
    },
    {
        nivel: "MÉDIA",
        classe: "nivel-media",
        pergunta: "Qual estádio ambos pretendem ir?",
        resposta: "maracanã",
        mensagemSucesso: "Nosso sonho no templo do futebol! ⚽"
    },
    {
        nivel: "MÉDIA",
        classe: "nivel-media",
        pergunta: "Qual foi a maior conquista de Davi?",
        resposta: "ana", // Validação flexível
        mensagemSucesso: "Com certeza, minha maior e melhor conquista. ❤️"
    },
    {
        nivel: "DIFÍCIL",
        classe: "nivel-dificil",
        pergunta: "Qual foi a cor da primeira rosa que Ana ganhou?",
        resposta: "rosa",
        mensagemSucesso: "Tão linda quanto você. 🌹"
    },
    {
        nivel: "DIFÍCIL",
        classe: "nivel-dificil",
        pergunta: "Quantos minutos eu aguento ficar sem você?",
        resposta: "0 segundos",
        mensagemSucesso: "Cada segundo longe é uma tortura... ❤️"
    },
    {
        nivel: "IMPOSSÍVEL",
        classe: "nivel-impossivel",
        pergunta: "Qual maior sonho dos dois?",
        resposta: "juntos", // Validação flexível
        mensagemSucesso: "Sempre e para sempre, meu amor. ❤️"
    }
];

// 2. TEXTO DA CARTA FINAL
const textoCarta = `Provavelmente, nesse momento, você já recebeu as flores, sua naninha… talvez já tenha recebido aquela surpresa de manhã também. Mas esse aplicativo é diferente de tudo isso. Ele foi feito pra tentar te mostrar, mesmo que eu nunca consiga explicar totalmente, tudo o que eu sinto por você.

E antes de qualquer coisa… parabéns por ter chegado até aqui. Oficialmente, você já pode ser considerada a hacker mais linda do mundo ❤️

Talvez agora você esteja com vontade de chorar… e sinceramente? Eu também estaria. Porque tudo isso aqui é só uma pequena parte do tamanho do amor que eu sinto por você. Eu queria que você soubesse o quanto você é importante pra mim. Você mudou meus dias, meus pensamentos, meu coração inteiro. Tudo em mim ficou mais leve depois que você chegou.

Quero cuidar de você em todos os momentos da sua vida. Quero estar do seu lado nos dias bons, nos difíceis, nos cansativos, nos felizes… em todos. Quero ser o motivo do seu sorriso, te encher de beijo, carinho, abraço e fazer você se sentir a mulher mais amada desse mundo.

E às vezes eu paro pra pensar… como eu não falei com você antes? Quem diria que aquela princesinha que ia comprar pão se tornaria o amor da minha vida? Parece coisa de filme. Porque hoje eu simplesmente não consigo imaginar minha vida sem você nela.

Você tem noção do que é pensar em alguém o dia inteiro? Sentir saudade em questão de minutos? Teve um dia que você saiu pra limpar as coisas, e poucos minutos depois eu já tava morrendo de saudade. Porque quando você vai embora, parece que leva junto a melhor parte do meu dia.

Você é tão importante pra mim que eu enfrentaria qualquer coisa por você. Eu te protegeria do mundo inteiro, sem pensar duas vezes. Porque ter você ao meu lado é ter paz. É ter amor. É ter lar.

E é com você que eu quero viver tudo. Cada sonho, cada conquista, cada momento simples. Porque a dona do meu coração é você… e sempre vai ser você.

Obrigado por existir. Obrigado por me fazer sentir amado. Obrigado por ser minha melhor escolha todos os dias.

Feliz 0.1 pra nós, meu amor ❤️

Eu te amo infinitamente, minha princesa.`;

// 3. SELEÇÃO DE ELEMENTOS
const bootLog = document.getElementById('boot-log');
const bootAction = document.getElementById('boot-action');
const startBtn = document.getElementById('start-btn');
const bootScreen = document.getElementById('boot-screen');
const gameScreen = document.getElementById('game-screen');
const puzzleHint = document.getElementById('puzzle-hint');
const userInput = document.getElementById('user-input');
const errorMsg = document.getElementById('error-msg');
const memoryUnlock = document.getElementById('memory-unlock');
const memoryText = document.getElementById('memory-text');
const nextPhaseBtn = document.getElementById('next-phase-btn');
const finalScreen = document.getElementById('final-screen');
const finalLetter = document.getElementById('final-letter');
const finalActions = document.getElementById('final-actions');
const difficultyTag = document.getElementById('difficulty-tag');
const phaseCounter = document.getElementById('phase-counter');

let faseAtual = 0;

// 4. LÓGICA DE BOOT COM BARRA DE PROGRESSO
const logs = [
    "> INITIALIZING SYSTEM...",
    "> LOADING CORE_MEMORIES.DLL...",
    "> BYPASSING SECURITY LAYER...",
    "> SEARCHING FOR AUTHORIZED_USER: ANA..."
];

function mostrarLogs(index) {
    if (index < logs.length) {
        const p = document.createElement('p');
        p.textContent = logs[index];
        bootLog.appendChild(p);
        setTimeout(() => mostrarLogs(index + 1), 600);
    } else {
        carregarBarra();
    }
}

function carregarBarra() {
    const pBar = document.createElement('p');
    pBar.className = "progress-bar-text";
    bootLog.appendChild(pBar);
    
    let progresso = 0;
    const interval = setInterval(() => {
        progresso += 10;
        let blocos = "█".repeat(progresso / 10);
        pBar.textContent = `> PROGRESS: [${blocos.padEnd(10, ' ')}] ${progresso}%`;
        
        if (progresso >= 100) {
            clearInterval(interval);
            bootAction.classList.remove('hidden');
        }
    }, 250);
}

// 5. GERENCIAMENTO DAS FASES
function carregarFase() {
    errorMsg.classList.add('hidden');
    memoryUnlock.classList.add('hidden');
    userInput.value = "";
    userInput.disabled = false;
    userInput.focus();

    const dadosFase = fases[faseAtual];
    
    // Atualiza cabeçalho
    difficultyTag.textContent = `NÍVEL_${dadosFase.nivel}`;
    difficultyTag.className = dadosFase.classe;
    phaseCounter.textContent = `PHASE: ${faseAtual + 1}/${fases.length}`;
    
    puzzleHint.textContent = "";
    efeitoDigitação(dadosFase.pergunta, puzzleHint, 40);
}

function verificarResposta() {
    const chute = userInput.value.toLowerCase().trim();
    const fase = fases[faseAtual];
    let acertou = false;

    // Lógica flexível para as fases "Ana" e "Juntos"
    if (fase.resposta === "ana" || fase.resposta === "juntos") {
        if (chute.includes(fase.resposta)) acertou = true;
    } else {
        if (chute === fase.resposta) acertou = true;
    }

    if (acertou) {
        userInput.disabled = true;
        errorMsg.classList.add('hidden');
        memoryText.textContent = fase.mensagemSucesso;
        memoryUnlock.classList.remove('hidden');
        
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#ff4d88', '#ffffff']
        });
    } else {
        errorMsg.classList.remove('hidden');
        userInput.value = "";
    }
}

// 6. TRANSIÇÃO PARA A CARTA FINAL
function finalizarJogo() {
    gameScreen.classList.add('hidden');
    finalScreen.classList.remove('hidden');
    
    efeitoDigitação(textoCarta, finalLetter, 45, () => {
        finalActions.classList.remove('hidden');
        lancarConfeteFinal();
    });
}

// 7. UTILITÁRIOS
function efeitoDigitação(texto, elemento, velocidade, callback) {
    let i = 0;
    elemento.innerHTML = "";
    
    function digitar() {
        if (i < texto.length) {
            if (texto.charAt(i) === '\n') {
                elemento.innerHTML += "<br>";
            } else {
                elemento.innerHTML += texto.charAt(i);
            }
            i++;
            // Scroll automático da carta
            const wrapper = document.querySelector('.letter-wrapper');
            if (wrapper) wrapper.scrollTop = wrapper.scrollHeight;
            
            setTimeout(digitar, velocidade);
        } else if (callback) {
            callback();
        }
    }
    digitar();
}

function lancarConfeteFinal() {
    const duracao = 6 * 1000;
    const fim = Date.now() + duracao;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d88', '#ffffff']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff4d88', '#ffffff']
        });

        if (Date.now() < fim) {
            requestAnimationFrame(frame);
        }
    }());
}

// 8. EVENT LISTENERS
startBtn.addEventListener('click', () => {
    bootScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');
    carregarFase();
});

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') verificarResposta();
});

nextPhaseBtn.addEventListener('click', () => {
    faseAtual++;
    if (faseAtual < fases.length) {
        carregarFase();
    } else {
        finalizarJogo();
    }
});

window.onload = () => mostrarLogs(0);