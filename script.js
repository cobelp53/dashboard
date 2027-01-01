// =========================================================================
// ⚙️ CONFIGURAÇÃO GLOBAL E VARIÁVEIS DO PAINEL (COBEL - P53)
// =========================================================================

/**
 * CONFIGURAÇÃO GLOBAL DO PAINEL
 * Centraliza todos os textos, intervalos de tempo, endpoints e credenciais.
 * Facilitará a integração futura com um painel de administração que altere estes valores.
 */
let CONFIG_GLOBAL = {
    // 🏷️ Textos fixos e títulos exibidos na interface (HTML)
    textos: {
        cabecalhoTitulo: "COBEL - P53",
        cabecalhoSubtitulo: "COMISSÃO DE BEM ESTAR E LAZER",
        tituloProgramacao: "📅 PROGRAMAÇÃO DE BORDO",
        tituloRefeitorio: "🍽️ Refeitório",
        tituloEstaSemana: "🗓️ Esta Semana",
        tituloDestaques: "🖼️ DESTAQUES",
        tituloDestaques2: "🌟 DESTAQUES EXTRAS",
        tituloVotacaoPC: "💬 PARTICIPE DA COBEL",
        tituloVotacaoMobile: "📈 RESULTADO DA VOTAÇÃO",
        subtituloVotacao: "Use o QR Code e fique por dentro",
        rotuloVotacaoFilme: "🗳️ Votação do filme",
        textoVotacaoPCInstrucao: "Use o QR Code acima para votar!",
        textoVotacaoMobileBotao: "📲 CLIQUE AQUI PARA VOTAR!",
        textoVotoSucesso: "✨ Sucesso! O comando de limpeza foi enviado.",
        rodapeTicker: "Sejam bem-vindos à Plataforma P53, boa estadia! | Portal desenvolvido pela Automação de P53 © 2026"
    },

    // 🔑 Credenciais e segurança do painel
    seguranca: {
        senhaAdmin: "1234", // Senha de acesso à tela de controle interna
    },

    // 🌧️ Configuração geográfica para a previsão do tempo (Open-Meteo API)
    clima: {
        latitude: -22.042,                 // Coordenada Latitude para a P53 (Bacia de Campos)
        longitude: -41.051,                // Coordenada Longitude para a P53
        frequenciaAtualizacaoMs: 1800000,  // Tempo entre atualizações do clima (30 minutos)
    },

    // 📊 Integração com Google Sheets (Formulário e Respostas)
    votacao: {
        // Link direto do Formulário de Votação (Google Forms)
        urlInteracaoForm: "https://docs.google.com/forms/d/e/1FAIpQLScHi3wYt85jdh1P2hJXNlt2h2hB6KRbWYrl1PLE49xektVPpA/viewform",
        urlBoasVindas: "https://cobelp53.github.io/dashboard/",

        // ID da Planilha Google obtida das respostas do Google Forms
        sheetId: "12uZTiil0aRZ80rlE3TNEMitlSn8E2cxZk4Srbefozk4",
        sheetName: "Respostas ao formulário 1",
        voteColumnIndex: 1,                // Índice da coluna de votos (0-indexado, 1 = segunda coluna)
        frequenciaAtualizacaoMs: 30000,    // Atualização do gráfico de votos na tela (30 segundos)
        tamanhoQRCode: 185,                // Tamanho em pixels (largura x altura) do QR Code na tela

        // Cores do gráfico de pizza (Chart.js) para cada fatia
        coresGrafico: [
            '#006837', // Verde Petrobras
            '#004B87', // Azul Petrobras
            '#FDB913', // Amarelo Petrobras
            '#FF6384', // Rosa/Vermelho
            '#9966FF', // Roxo
            '#FF9F40', // Laranja
            '#7BC67E', // Verde Claro
            '#E7E9ED'  // Cinza Claro
        ],

        // URL da API do Google Apps Script configurada para ler/salvar legendas e resetar votos
        urlAppsScript: "https://script.google.com/macros/s/AKfycbztMjTKYovMJFVwIkdLFtGj8-Ar6FOxRkhQIKIeTCq0SiMxiuwCJouZ4Z4z4HRe5dAI/exec"
    },

    // ⏱️ Tempos de execução, intervalos e transições internas do sistema
    sistemas: {
        frequenciaRelogioMs: 1000,              // Atualização do relógio no rodapé (1 segundo)
        frequenciaDestaqueProgramacaoMs: 60000, // Checagem do evento atual da programação (1 minuto)
        duracaoDestaqueEventoMinutos: 60,       // Tempo de duração do destaque de um evento (60 minutos)
        intervaloCarrosselPadraoMs: 10000,      // Tempo padrão de exibição de um slide caso não tenha tempo individual
        limiteTempoVideoMs: 60000,               // Tempo limite de segurança para exibição de um vídeo (60 segundos)
        frequenciaReloadCompletoMs: 14400000,   // Recarregamento forçado da página para prevenção de travamentos (4 horas)
        frequenciaChecagemCommitMs: 180000,     // Checagem de novas versões publicadas no GitHub Pages (3 minutos)
    },

    // 🐙 Configurações públicas do repositório GitHub para sincronização de preenchimento
    github: {
        owner: "cobelp53",
        repo: "dashboard",
        branch: "main"
    },

    // 📸 Configurações da Faixa de Fotos Passando (Pasta / Google Fotos)
    galeria: {
        titulo: "📸 MOMENTOS P-53",
        albumGoogleFotos: "https://photos.app.goo.gl/qCg7F1HDynM1cPFw6",
        pastaLocal: "imagens/galeria",
        segundosPorFoto: 12
    },

    // 🚁 Configurações do Informativo de Voos SITAP (P-53) via Google Apps Script dedicado
    voos: {
        urlAppsScriptVoos: "https://script.google.com/macros/s/AKfycbx4ZA8JlLldYBH4LrSnMEvYhCyiG0Ui1VI51OgEwsm5EX5tTRNbGVQk0EBVhV-zye062w/exec"
    },

    // 🍽️ Monitoramento local da Fila do Refeitório (contagem ajustável, somente GET)
    fila: {
        urlAppsScriptFila: "https://script.google.com/macros/s/AKfycbwyJ-nFmlA-it0NxffbCNDoYKhidkIxQxNV9Ne9HldtB4wxgx6HlkY4We3xmxiuvEr-vA/exec",
        frequenciaAtualizacaoMs: 30000,
        validadeMaximaSegundos: 600,
        inicioContagem: 0,
        limiteMaximo: 10
    }
};

// 🍽️ Padrão preservado mesmo quando config.json sobrescreve CONFIG_GLOBAL
const FILA_REFEITORIO_PADRAO = {
    urlAppsScriptFila: "https://script.google.com/macros/s/AKfycbwyJ-nFmlA-it0NxffbCNDoYKhidkIxQxNV9Ne9HldtB4wxgx6HlkY4We3xmxiuvEr-vA/exec",
    frequenciaAtualizacaoMs: 30000,
    validadeMaximaSegundos: 600,
    inicioContagem: 0,
    limiteMaximo: 10
};

// 🔹 DADOS DA ROTINA DIÁRIA (Exibida na coluna "Refeitório")
let programacaoDia = [
    { hora: "05:00", atividade: "Café da manhã" },
    { hora: "09:00", atividade: "Lanche da manhã" },
    { hora: "11:00", atividade: "Almoço" },
    { hora: "15:00", atividade: "Lanche da tarde" },
    { hora: "18:00", atividade: "Jantar" },
    { hora: "21:00", atividade: "Lanche" },
    { hora: "23:30", atividade: "Ceia" },
];

// 🔹 DADOS DA PROGRAMAÇÃO SEMANAL (Exibida na coluna "Esta Semana")
let programacaoSemana = [
    { dia: "Dom", evento: "🥩 Churrasco de 11h as 13h" },
    { dia: "Seg", evento: "🎤 Karaokê as 19h no cinema" },
    { dia: "Ter", evento: "🏋🏽‍♂️ Dia livre" },
    { dia: "Qua", evento: "🍕 Pizza de 21h as 22h" },
    { dia: "Qui", evento: "🎬 Cinema as 20h" },
    { dia: "Sex", evento: "🍔 Hambúrguer de 21h as 22h" },
    { dia: "Sab", evento: "🍕 Pizza de 21h as 22h" }
];

// 🔹 SLIDES DO CARROSSEL DE DESTAQUES (Textos/Imagens e tempos individuais em milissegundos)
// Dica: vídeos (ex: .mp4, .mov) rodam inteiros e passam para o próximo slide automaticamente quando terminam!
let destaques = [
    { tipo: "voos", tempo: 15000, visivel: true },
    { tipo: "brasileirao", tempo: 15000, visivel: true },
    { tipo: "copa", tempo: 15000, visivel: false },
    { url: "imagens/paltaformanoite1.jpeg", legenda: "Foto do mês - Plataforma P53", tempo: 3000, visivel: true },
    { url: "imagens/quadra.jpeg", legenda: "A bola vai voltar a rolar! A reforma da nossa quadra de futebol está a todo vapor.", tempo: 3000, visivel: true },
    { url: "imagens/salajogos5.jpg", legenda: "A Sala de Jogos está ficando cada dia melhor. Novidades a caminho!", tempo: 8000, visivel: true },
    { url: "imagens/pipoqueiramontagem.JPG", legenda: "E o Cine Pipoca fez juz ao nome!!", tempo: 3000, visivel: true },
    { url: "imagens/karaoke.mov", legenda: "Solte a voz! Karaokê todas as segundas às 19h no cinema.", visivel: true },
    {
        titulo: "Bem-Estar e Lazer em Evolução",
        texto: "<br>Confira as atualizações que estão transformando nossos espaços de convivência:<br><br>🎮 Nossa Sala de Jogos já está disponível! E temos fliperamas, ping-pong e mesa de carteado. Em breve Pebolim. <br><br>⚽ Reforma da Quadra: As obras na quadra estão a todo vapor! Estamos renovando a estrutura para garantir partidas com mais qualidade e segurança.<br><br>",
        tempo: 10000,
        visivel: true
    }
];

// 🔹 SLIDES DO SEGUNDO CARROSSEL (NOVO DESTAQUE - LADO A LADO NA TV 47")
let destaques2 = [
    { tipo: "brasileirao", tempo: 15000, visivel: true },
    { url: "imagens/salajogos6.jpg", legenda: "A Sala de Jogos está ficando cada dia melhor.", tempo: 6000, visivel: true },
    { url: "imagens/plataformadefrentedia.jpg", legenda: "Plataforma P-53 — Bacia de Campos", tempo: 6000, visivel: true }
];


// =========================================================================
// 🖥️ INICIALIZAÇÃO E RENDERIZAÇÃO DA INTERFACE (DOM)
// =========================================================================

/**
 * Injeta dinamicamente os textos e títulos configurados no CONFIG_GLOBAL nos IDs da página.
 */
function inicializarTextosInterface() {
    const mapeamento = {
        'cabecalho-titulo': CONFIG_GLOBAL.textos.cabecalhoTitulo,
        'cabecalho-subtitulo': CONFIG_GLOBAL.textos.cabecalhoSubtitulo,
        'titulo-programacao': CONFIG_GLOBAL.textos.tituloProgramacao,
        'titulo-refeitorio': CONFIG_GLOBAL.textos.tituloRefeitorio,
        'titulo-esta-semana': CONFIG_GLOBAL.textos.tituloEstaSemana,
        'titulo-destaques': CONFIG_GLOBAL.textos.tituloDestaques,
        'titulo-destaques-2': CONFIG_GLOBAL.textos.tituloDestaques2 || "🌟 DESTAQUES EXTRAS",
        'titulo-galeria-fotos': CONFIG_GLOBAL.galeria?.titulo || "📸 MOMENTOS P-53",
        'titulo-votacao-pc': CONFIG_GLOBAL.textos.tituloVotacaoPC,
        'titulo-votacao-mobile': CONFIG_GLOBAL.textos.tituloVotacaoMobile,
        'qr-subtitulo': CONFIG_GLOBAL.textos.subtituloVotacao,
        'votacao-titulo': CONFIG_GLOBAL.textos.rotuloVotacaoFilme,
        'ticker-msg': CONFIG_GLOBAL.textos.textoVotoSucesso // placeholder para redefinir depois
    };

    // Aplica os textos dinâmicos do objeto de configuração global
    for (const [id, texto] of Object.entries(mapeamento)) {
        const elemento = document.getElementById(id);
        if (elemento) {
            // Se for o ticker, vamos usar a mensagem customizada de rodapé + status discreto de voos
            if (id === 'ticker-msg') {
                elemento.innerHTML = montarTextoTickerComVoos();
            } else {
                elemento.innerHTML = texto;
            }
        }
    }
}

/**
 * Adapta o layout do botão/link de votação do Cinema baseado no dispositivo (Mobile vs Desktop)
 */
function adaptarLinkVotacaoMobile() {
    const linkVotacao = document.getElementById('link-votacao');

    if (linkVotacao) {
        if (window.innerWidth <= 768) {
            // Mobile: Botão clicável de votação (abre o formulário direto)
            linkVotacao.innerText = CONFIG_GLOBAL.textos.textoVotacaoMobileBotao;
            linkVotacao.href = CONFIG_GLOBAL.votacao.urlInteracaoForm;
            linkVotacao.style.color = "var(--petro-azul)";
            linkVotacao.style.fontWeight = "bold";
            linkVotacao.style.textDecoration = "underline";
            linkVotacao.style.cursor = "pointer";
            linkVotacao.style.display = "inline-block";
        } else {
            // Desktop: Apenas texto indicativo para usar o QR Code
            linkVotacao.innerText = CONFIG_GLOBAL.textos.textoVotacaoPCInstrucao;
            linkVotacao.href = "#";
            linkVotacao.style.color = "var(--texto-claro)";
            linkVotacao.style.fontWeight = "normal";
            linkVotacao.style.textDecoration = "none";
            linkVotacao.style.cursor = "default";
        }
    }
}

/**
 * Cria a estrutura HTML e preenche a programação (Rotina diária e Programação semanal)
 */
function renderizarProgramacao() {
    // 1. Renderiza a Programação Diária (Refeitório)
    const containerDia = document.getElementById('lista-programacao-dia');
    if (containerDia) {
        containerDia.innerHTML = programacaoDia.map(item => `
            <li><span class="hora">${item.hora}</span><span class="atividade">${item.atividade}</span></li>
        `).join('');
    }

    // 2. Renderiza a Programação Semanal
    const containerSemana = document.getElementById('lista-programacao-semana');
    if (containerSemana) {
        containerSemana.innerHTML = programacaoSemana.map(item => `
            <li><span class="dia">${item.dia}</span><span class="evento">${item.evento}</span></li>
        `).join('');
    }

    // Aplica o destaque inicial
    destacarEventoAtual();

    // Auto-ajusta divisão de altura e tamanho das fontes (Refeitório e Esta Semana) no PC/TV
    requestAnimationFrame(() => ajustarFontesProgramacaoBordo());
}

/**
 * Divide proporcionalmente o espaço entre "Refeitório" e "Esta Semana" no PC/TV
 * e calcula o maior tamanho de fonte possível para que nenhum item/dia seja cortado.
 */
function ajustarFontesProgramacaoBordo() {
    const blocoDia = document.querySelector('.col-programacao .prog-bloco.dia');
    const blocoSemana = document.querySelector('.col-programacao .prog-bloco.semana');
    const ulDia = document.getElementById('lista-programacao-dia');
    const ulSemana = document.getElementById('lista-programacao-semana');
    if (!blocoDia || !blocoSemana || !ulDia || !ulSemana) return;

    // No mobile, remove estilos inline para manter o fluxo natural
    if (window.innerWidth <= 768) {
        [blocoDia, blocoSemana].forEach(b => { b.style.flex = ''; });
        [ulDia, ulSemana].forEach(ul => {
            ul.style.gap = '';
            ul.querySelectorAll('li').forEach(li => {
                li.style.fontSize = '';
                li.style.padding = '';
                li.style.lineHeight = '';
                li.style.flex = '';
            });
        });
        return;
    }

    // 1. Estima o peso visual (linhas aproximadas) de cada bloco para dividir o espaço com justiça
    const estimarPesoLista = (ul) => {
        const itens = Array.from(ul.querySelectorAll('li'));
        if (!itens.length) return 1;
        return itens.reduce((soma, li) => {
            const len = (li.textContent || '').trim().length;
            return soma + (len > 36 ? 1.85 : len > 24 ? 1.3 : 1);
        }, 0);
    };

    const pesoDia = estimarPesoLista(ulDia);
    const pesoSemana = estimarPesoLista(ulSemana);
    const somaPesos = Math.max(1, pesoDia + pesoSemana);
    const propDia = Math.max(0.32, Math.min(0.62, pesoDia / somaPesos));
    const propSemana = 1 - propDia;

    blocoDia.style.flex = `${propDia.toFixed(3)} 1 0%`;
    blocoSemana.style.flex = `${propSemana.toFixed(3)} 1 0%`;

    // 2. Busca binária do maior font-size que cabe 100% sem cortar e depois expande os itens para ocupar 100% da altura
    const ajustarBloco = (ul) => {
        const itens = Array.from(ul.querySelectorAll('li'));
        if (!itens.length) return;
        const alturaDisponivel = ul.clientHeight;
        if (alturaDisponivel < 30) return;

        let minPx = 8.5;
        let maxPx = Math.min(34, Math.max(20, window.innerWidth * 0.02));
        let melhorPx = minPx;

        const aplicarTamanho = (px, expandir) => {
            const padV = Math.max(1.5, px * 0.18);
            const padH = Math.max(5, px * 0.42);
            const gapPx = Math.max(2, Math.min(7, px * 0.24));
            ul.style.gap = `${gapPx.toFixed(1)}px`;
            itens.forEach(li => {
                li.style.flex = expandir ? '1 1 auto' : '0 0 auto';
                li.style.fontSize = `${px.toFixed(2)}px`;
                li.style.padding = `${padV.toFixed(1)}px ${padH.toFixed(1)}px`;
                li.style.lineHeight = px < 11 ? '1.12' : '1.18';
            });
        };

        for (let iter = 0; iter < 13; iter++) {
            const meio = (minPx + maxPx) / 2;
            aplicarTamanho(meio, false);
            if (ul.scrollHeight <= alturaDisponivel) {
                melhorPx = meio;
                minPx = meio;
            } else {
                maxPx = meio;
            }
        }
        aplicarTamanho(melhorPx, true);
    };

    ajustarBloco(ulDia);
    ajustarBloco(ulSemana);
}


// =========================================================================
// ⏰ LÓGICA DE EVENTOS, DATA E DESTAQUES TEMPORAIS
// =========================================================================

/**
 * Atualiza dinamicamente as classes CSS para destacar o evento atual ou o próximo da programação
 */
function destacarEventoAtual() {
    const agora = new Date();
    const diaHoje = agora.getDay();
    const minutosAtuais = agora.getHours() * 60 + agora.getMinutes();

    const itensDia = document.querySelectorAll('#lista-programacao-dia li');
    let indiceDestacado = -1;

    // 1. Procura por um evento ativo recente (que iniciou há menos de 1 hora)
    const duracaoLimiteMinutos = CONFIG_GLOBAL.sistemas.duracaoDestaqueEventoMinutos;
    for (let i = 0; i < programacaoDia.length; i++) {
        const [h, m] = programacaoDia[i].hora.split(':').map(Number);
        const minutosEvento = h * 60 + m;
        if (minutosAtuais >= minutosEvento && minutosAtuais < minutosEvento + duracaoLimiteMinutos) {
            indiceDestacado = i; // Define como o evento ativo
        }
    }

    // 2. Se não houver evento ativo (entre janelas), destaca o próximo evento da programação
    if (indiceDestacado === -1) {
        for (let i = 0; i < programacaoDia.length; i++) {
            const [h, m] = programacaoDia[i].hora.split(':').map(Number);
            const minutosEvento = h * 60 + m;
            if (minutosEvento > minutosAtuais) {
                indiceDestacado = i;
                break;
            }
        }
    }

    // Aplica visualmente o destaque no refeitório
    itensDia.forEach((li, index) => {
        if (index === indiceDestacado) {
            li.classList.add('destaque');
        } else {
            li.classList.remove('destaque');
        }
    });

    // 3. Aplica visualmente o destaque no dia da semana correspondente
    const itensSemana = document.querySelectorAll('#lista-programacao-semana li');
    let semanaDestacado = false;

    itensSemana.forEach((li, index) => {
        li.classList.remove('destaque');
        if (!semanaDestacado && diaHoje == index) {
            li.classList.add('destaque');
            semanaDestacado = true;
        }
    });

    // Fallbacks de segurança se toda a rotina do dia ou da semana já tiver passado
    if (indiceDestacado === -1 && itensDia.length > 0) {
        itensDia[itensDia.length - 1].classList.add('destaque');
    }
    if (!semanaDestacado && itensSemana.length > 0) {
        itensSemana[itensSemana.length - 1].classList.add('destaque');
    }
}

/**
 * Atualiza o relógio digital no canto inferior direito a cada segundo
 */
function atualizarDataHora() {
    const agora = new Date();
    const dd = String(agora.getDate()).padStart(2, '0');
    const mm = String(agora.getMonth() + 1).padStart(2, '0');
    const yyyy = agora.getFullYear();
    const hh = String(agora.getHours()).padStart(2, '0');
    const min = String(agora.getMinutes()).padStart(2, '0');
    const ss = String(agora.getSeconds()).padStart(2, '0');

    const completo = `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;

    const elTickerHora = document.getElementById('data-hora-ticker');
    if (elTickerHora) {
        elTickerHora.textContent = completo;
    }
}


// =========================================================================
// 🎠 CARROSSEL DE IMAGENS E DESTAQUES (AUTOMÁTICO E MANUAL)
// =========================================================================

let indiceImagem = 0;
let timerCarrossel;
let destaquesAtivos = [];

/**
 * Renderiza os slides (Imagens, Vídeos ou Caixa de Textos Informativos) na tela
 */
// Converte "HH:MM" em minutos desde 00:00 (retorna null se inválido)
function parseHoraMinutos(horaStr) {
    if (!horaStr || typeof horaStr !== 'string') return null;
    const m = horaStr.trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
}

// Filtra qualquer lista de destaques de acordo com as regras de agendamento (data/hora, horário diário e dias da semana)
function obterDestaquesFiltradosLista(listaOrigem) {
    const agora = new Date();
    const diasSemanaNomes = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
    const diaSemanaAtual = diasSemanaNomes[agora.getDay()];
    const minutosAgora = agora.getHours() * 60 + agora.getMinutes();

    return (listaOrigem || []).filter(item => {
        if (item.visivel === false) return false;

        if (item.dataInicio) {
            const dataIni = new Date(item.dataInicio.replace(" ", "T"));
            if (!isNaN(dataIni.getTime()) && agora < dataIni) {
                return false;
            }
        }
        if (item.dataFim) {
            const dataFim = new Date(item.dataFim.replace(" ", "T"));
            if (!isNaN(dataFim.getTime()) && agora > dataFim) {
                return false;
            }
        }

        if (item.diasSemana) {
            const dias = Array.isArray(item.diasSemana) ? item.diasSemana : [item.diasSemana];
            if (dias.length > 0 && !dias.includes(diaSemanaAtual)) {
                return false;
            }
        }

        // Janela de horário diário (sem precisar de data — ex: 06:00 às 13:30, ou noturna 22:00 às 02:00)
        const minIni = parseHoraMinutos(item.horaInicio);
        const minFim = parseHoraMinutos(item.horaFim);
        if (minIni !== null && minFim !== null) {
            if (minIni <= minFim) {
                if (minutosAgora < minIni || minutosAgora > minFim) return false;
            } else {
                // Virada de meia-noite (ex: 22:00 até 02:00)
                if (minutosAgora < minIni && minutosAgora > minFim) return false;
            }
        } else if (minIni !== null) {
            if (minutosAgora < minIni) return false;
        } else if (minFim !== null) {
            if (minutosAgora > minFim) return false;
        }

        return true;
    });
}

function obterDestaquesFiltrados() {
    return obterDestaquesFiltradosLista(destaques);
}

// Verifica periodicamente se os destaques agendados mudaram e atualiza o carrossel se necessário
function verificarDestaquesAgendados() {
    const novosDestaques = obterDestaquesFiltrados();
    
    // Comparar se os itens mudaram (por tipo, url, titulo, texto)
    let mudou = novosDestaques.length !== destaquesAtivos.length;
    if (!mudou) {
        for (let i = 0; i < novosDestaques.length; i++) {
            if (novosDestaques[i].url !== destaquesAtivos[i].url ||
                novosDestaques[i].tipo !== destaquesAtivos[i].tipo ||
                novosDestaques[i].titulo !== destaquesAtivos[i].titulo ||
                novosDestaques[i].texto !== destaquesAtivos[i].texto ||
                novosDestaques[i].legenda !== destaquesAtivos[i].legenda ||
                novosDestaques[i].tempo !== destaquesAtivos[i].tempo ||
                novosDestaques[i].intervaloFotoMs !== destaquesAtivos[i].intervaloFotoMs ||
                novosDestaques[i].efeitoTransicao !== destaquesAtivos[i].efeitoTransicao ||
                JSON.stringify(novosDestaques[i].fotos) !== JSON.stringify(destaquesAtivos[i].fotos) ||
                JSON.stringify(novosDestaques[i].diasSemana) !== JSON.stringify(destaquesAtivos[i].diasSemana) ||
                novosDestaques[i].dataInicio !== destaquesAtivos[i].dataInicio ||
                novosDestaques[i].dataFim !== destaquesAtivos[i].dataFim ||
                novosDestaques[i].horaInicio !== destaquesAtivos[i].horaInicio ||
                novosDestaques[i].horaFim !== destaquesAtivos[i].horaFim) {
                mudou = true;
                break;
            }
        }
    }
    
    if (mudou) {
        console.log("Programação de banners mudou! Re-renderizando carrossel.");
        // Parar o carrossel atual
        clearTimeout(timerCarrossel);
        // Atualizar lista ativa
        destaquesAtivos = novosDestaques;
        
        // Obter container e renderizar
        const container = document.getElementById('carrossel-imagens');
        if (container) {
            if (indiceImagem >= destaquesAtivos.length) {
                indiceImagem = 0;
            }
            renderizarCarrossel();
            iniciarCarrossel();
        }
    }
}

/**
 * Renderiza os slides (Imagens, Vídeos ou Caixa de Textos Informativos) na tela
 */
let versaoMidiaCarrossel = Date.now();

function montarUrlMidiaCarrossel(url, versao = versaoMidiaCarrossel) {
    if (!url || typeof url !== 'string') return '';
    if (/^(https?:|data:|blob:)/i.test(url)) return url;
    const separador = url.includes('?') ? '&' : '?';
    return `${url}${separador}_v=${versao}`;
}

function configurarRecuperacaoImagem(img, urlOriginal) {
    img.dataset.urlOriginal = urlOriginal;
    img.dataset.tentativas = '0';
    img.dataset.falhou = 'false';

    img.onload = () => {
        img.dataset.falhou = 'false';
        img.dataset.tentativas = '0';
        img.style.visibility = '';
    };

    img.onerror = () => {
        img.dataset.falhou = 'true';
        img.style.visibility = 'hidden';
        const tentativas = parseInt(img.dataset.tentativas || '0', 10) + 1;
        img.dataset.tentativas = String(tentativas);

        if (tentativas <= 6) {
            const atrasosMs = [5000, 10000, 15000, 20000, 30000, 45000];
            const espera = atrasosMs[tentativas - 1] || 30000;
            console.warn(`Imagem falhou ao carregar (${urlOriginal}). Nova tentativa ${tentativas}/6 em ${espera / 1000}s...`);
            setTimeout(() => {
                if (document.body.contains(img) && img.dataset.falhou === 'true') {
                    img.src = montarUrlMidiaCarrossel(urlOriginal, Date.now());
                }
            }, espera);
        }
    };
}

function criarSlideImagemComFundoBlur(url, ativa) {
    const wrap = document.createElement('div');
    wrap.className = `slide-imagem-wrap ${ativa ? 'ativa' : ''}`;

    const urlResolvida = montarUrlMidiaCarrossel(url);

    const bg = document.createElement('img');
    bg.className = 'slide-imagem-bg';
    bg.alt = '';
    bg.setAttribute('aria-hidden', 'true');
    bg.src = urlResolvida;

    const img = document.createElement('img');
    img.className = 'slide-imagem-frente';
    configurarRecuperacaoImagem(img, url);
    img.src = urlResolvida;

    const onloadOriginal = img.onload;
    img.onload = (ev) => {
        if (bg.src !== img.src) bg.src = img.src;
        if (onloadOriginal) onloadOriginal(ev);
    };

    wrap.appendChild(bg);
    wrap.appendChild(img);
    return wrap;
}

const MULTIFOTOS_EFEITOS_VALIDOS = ['kenburns', 'fade', 'slide', 'zoom'];
let googleFotosVideosSet = new Set();

function obterBaseGoogleFoto(url) {
    const s = String(url || '').trim();
    if (!/^https?:\/\/lh\d*\.googleusercontent\.com\/pw\//i.test(s)) return '';
    return s.split('=')[0];
}

function registrarVideosGoogleFotos(listaVideos) {
    if (!Array.isArray(listaVideos)) return;
    let adicionouNovo = false;
    listaVideos.forEach(u => {
        const base = obterBaseGoogleFoto(u);
        if (base && !googleFotosVideosSet.has(base)) {
            googleFotosVideosSet.add(base);
            adicionouNovo = true;
        }
    });
    if (adicionouNovo) {
        document.querySelectorAll('.slide-multifotos-wrap').forEach(el => {
            if (el._multifotos && typeof el._multifotos.sincronizarVideos === 'function') {
                el._multifotos.sincronizarVideos();
            }
        });
    }
}

function ehVideoUrl(url) {
    const s = String(url || '').trim();
    if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(s)) return true;
    if (/^https?:\/\/lh\d*\.googleusercontent\.com\/pw\/[^=]+=dv(\b|$)/i.test(s)) return true;
    const base = obterBaseGoogleFoto(s);
    return Boolean(base && googleFotosVideosSet.has(base));
}

function obterUrlReproducaoVideo(url) {
    const base = obterBaseGoogleFoto(url);
    if (base && (googleFotosVideosSet.has(base) || /=dv(\b|$)/i.test(String(url)))) {
        return `${base}=dv`;
    }
    return montarUrlMidiaCarrossel(url);
}

function obterPosterVideoGoogle(url) {
    const base = obterBaseGoogleFoto(url);
    return base ? `${base}=w900` : '';
}

function pararTodosTimersMultifotos(container) {
    if (!container) return;
    container.querySelectorAll('.slide-multifotos-wrap').forEach(el => {
        if (el._multifotos && typeof el._multifotos.destruir === 'function') {
            el._multifotos.destruir();
        }
    });
}

function criarSlideMultifotos(item, ativa) {
    const wrap = document.createElement('div');
    wrap.className = `slide-imagem-wrap slide-multifotos-wrap ${ativa ? 'ativa' : ''}`;

    const fotos = Array.isArray(item.fotos)
        ? item.fotos.map(u => String(u || '').trim()).filter(Boolean)
        : [];
    const intervaloMs = Math.max(1500, parseInt(item.intervaloFotoMs, 10) || 4000);
    const efeitoConfig = item.efeitoTransicao || 'kenburns';

    if (fotos.length === 0) {
        wrap.innerHTML = `<div class="multifotos-vazio">🎞️ Nenhuma foto ou vídeo selecionado neste card</div>`;
        return wrap;
    }

    const criarCamada = () => {
        const camada = document.createElement('div');
        camada.className = 'multifotos-camada';
        const bg = document.createElement('img');
        bg.className = 'slide-imagem-bg';
        bg.alt = '';
        bg.setAttribute('aria-hidden', 'true');
        const img = document.createElement('img');
        img.className = 'slide-imagem-frente';
        img.alt = item.legenda || 'Mídia do banner Multifotos';
        const video = document.createElement('video');
        video.className = 'multifotos-video';
        video.muted = true;
        video.loop = false;
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        video.preload = 'auto';
        video.style.display = 'none';
        camada.appendChild(bg);
        camada.appendChild(img);
        camada.appendChild(video);
        return { camada, bg, img, video, isVideo: false };
    };

    const camadas = [criarCamada(), criarCamada()];
    wrap.appendChild(camadas[0].camada);
    wrap.appendChild(camadas[1].camada);

    let contadorEl = null;
    let barraFillEl = null;
    if (fotos.length > 1) {
        contadorEl = document.createElement('span');
        contadorEl.className = 'multifotos-contador';
        contadorEl.textContent = `1 / ${fotos.length}`;
        wrap.appendChild(contadorEl);

        const barra = document.createElement('div');
        barra.className = 'multifotos-barra-progresso';
        barraFillEl = document.createElement('div');
        barraFillEl.className = 'multifotos-barra-fill';
        barra.appendChild(barraFillEl);
        wrap.appendChild(barra);
    }

    let indiceAtual = 0;
    let slotAtivo = 0;
    let timer = null;
    let timerLimparSaindo = null;
    let rodando = false;
    let alternadorKb = false;
    let onCicloCompletoCb = null;

    const limparVideoSlot = (slotObj) => {
        if (!slotObj || !slotObj.video) return;
        slotObj.video.pause();
        slotObj.video.onended = null;
        slotObj.video.onerror = null;
        slotObj.video.onloadedmetadata = null;
    };

    const carregarNaCamada = (slotObj, url) => {
        const urlResolvida = montarUrlMidiaCarrossel(url);
        const isVid = ehVideoUrl(url);
        slotObj.isVideo = isVid;
        limparVideoSlot(slotObj);

        if (isVid) {
            slotObj.bg.style.display = 'none';
            slotObj.img.style.display = 'none';
            slotObj.video.style.display = 'block';
            const videoSrc = obterUrlReproducaoVideo(url);
            const posterUrl = obterPosterVideoGoogle(url);
            if (posterUrl) {
                slotObj.video.poster = posterUrl;
            } else {
                slotObj.video.removeAttribute('poster');
            }
            if (slotObj.video.getAttribute('data-url-orig') !== videoSrc) {
                slotObj.video.setAttribute('data-url-orig', videoSrc);
                slotObj.video.src = videoSrc;
                slotObj.video.load();
            }
            try { slotObj.video.currentTime = 0; } catch (e) {}
        } else {
            slotObj.video.style.display = 'none';
            slotObj.bg.style.display = '';
            slotObj.img.style.display = '';
            slotObj.bg.src = urlResolvida;
            configurarRecuperacaoImagem(slotObj.img, url);
            slotObj.img.src = urlResolvida;
            const onloadOriginal = slotObj.img.onload;
            slotObj.img.onload = (ev) => {
                if (slotObj.bg.src !== slotObj.img.src) slotObj.bg.src = slotObj.img.src;
                if (onloadOriginal) onloadOriginal(ev);
            };
        }
    };

    const preCarregarProxima = () => {
        if (fotos.length <= 1) return;
        const proxUrl = fotos[(indiceAtual + 1) % fotos.length];
        if (ehVideoUrl(proxUrl)) return;
        const pre = new Image();
        pre.src = montarUrlMidiaCarrossel(proxUrl);
    };

    const reiniciarBarraProgresso = (duracaoMs) => {
        if (!barraFillEl) return;
        barraFillEl.style.animation = 'none';
        if (!duracaoMs || duracaoMs <= 0) return;
        void barraFillEl.offsetWidth;
        barraFillEl.style.animation = `mfProgresso ${duracaoMs}ms linear forwards`;
    };

    const escolherEfeito = (isVid) => {
        if (isVid) return 'fade';
        if (efeitoConfig === 'aleatorio') {
            return MULTIFOTOS_EFEITOS_VALIDOS[Math.floor(Math.random() * MULTIFOTOS_EFEITOS_VALIDOS.length)];
        }
        return MULTIFOTOS_EFEITOS_VALIDOS.includes(efeitoConfig) ? efeitoConfig : 'kenburns';
    };

    const limparClassesEfeito = (el) => {
        el.classList.remove(
            'mf-ativa', 'mf-saindo',
            'mf-efeito-kenburns-in', 'mf-efeito-kenburns-out',
            'mf-efeito-fade', 'mf-efeito-slide', 'mf-efeito-zoom'
        );
    };

    const agendarProximo = () => {
        clearTimeout(timer);
        timer = null;
        if (!rodando) return;

        const slotObj = camadas[slotAtivo];
        if (slotObj.isVideo) {
            const vid = slotObj.video;
            const tempoLimite = CONFIG_GLOBAL.sistemas.limiteTempoVideoMs || 60000;
            vid.loop = fotos.length === 1 && !onCicloCompletoCb;

            const atualizarBarraVideo = () => {
                if (vid.duration && isFinite(vid.duration) && vid.duration > 0) {
                    reiniciarBarraProgresso(Math.round(vid.duration * 1000));
                }
            };
            vid.onloadedmetadata = atualizarBarraVideo;
            if (vid.readyState >= 1) atualizarBarraVideo();

            vid.onended = () => {
                clearTimeout(timer);
                avancarFoto();
            };
            vid.onerror = () => {
                clearTimeout(timer);
                console.warn('Erro ao reproduzir vídeo no Multislide, pulando para próxima mídia...');
                avancarFoto();
            };
            vid.play().catch(e => console.log('Erro ao reproduzir vídeo no Multislide:', e));

            if (!vid.loop) {
                timer = setTimeout(() => avancarFoto(), tempoLimite);
            }
        } else {
            if (fotos.length <= 1) {
                if (onCicloCompletoCb) {
                    timer = setTimeout(() => {
                        const cb = onCicloCompletoCb;
                        onCicloCompletoCb = null;
                        if (cb) cb();
                    }, intervaloMs);
                }
                return;
            }
            reiniciarBarraProgresso(intervaloMs);
            timer = setTimeout(() => avancarFoto(), intervaloMs);
        }
    };

    carregarNaCamada(camadas[0], fotos[0]);
    const efeitoInicial = escolherEfeito(camadas[0].isVideo);
    camadas[0].camada.style.setProperty('--mf-duracao', `${intervaloMs}ms`);
    camadas[0].camada.classList.add('mf-ativa', efeitoInicial === 'kenburns' ? 'mf-efeito-kenburns-in' : `mf-efeito-${efeitoInicial}`);
    preCarregarProxima();

    const irParaIndiceFoto = (novoIndice, dispararCicloSeVoltouInicio = false) => {
        if (!document.body.contains(wrap)) {
            destruir();
            return;
        }
        clearTimeout(timer);
        timer = null;

        const destino = ((novoIndice % fotos.length) + fotos.length) % fotos.length;
        if (dispararCicloSeVoltouInicio && destino === 0 && onCicloCompletoCb) {
            const cb = onCicloCompletoCb;
            onCicloCompletoCb = null;
            limparVideoSlot(camadas[slotAtivo]);
            cb();
            return;
        }

        if (fotos.length <= 1) {
            agendarProximo();
            return;
        }

        const anteriorIdx = slotAtivo;
        const proximoSlot = 1 - slotAtivo;
        indiceAtual = destino;
        slotAtivo = proximoSlot;

        const camadaAnteriorObj = camadas[anteriorIdx];
        const camadaAnterior = camadaAnteriorObj.camada;
        const camadaNovaObj = camadas[proximoSlot];
        const camadaNova = camadaNovaObj.camada;

        limparVideoSlot(camadaAnteriorObj);
        carregarNaCamada(camadaNovaObj, fotos[indiceAtual]);

        limparClassesEfeito(camadaNova);
        camadaAnterior.classList.remove('mf-ativa');
        camadaAnterior.classList.add('mf-saindo');

        const efeito = escolherEfeito(camadaNovaObj.isVideo);
        alternadorKb = !alternadorKb;
        const classeEfeito = efeito === 'kenburns'
            ? (alternadorKb ? 'mf-efeito-kenburns-out' : 'mf-efeito-kenburns-in')
            : `mf-efeito-${efeito}`;

        camadaNova.style.setProperty('--mf-duracao', `${intervaloMs}ms`);
        void camadaNova.offsetWidth;
        camadaNova.classList.add('mf-ativa', classeEfeito);

        clearTimeout(timerLimparSaindo);
        timerLimparSaindo = setTimeout(() => {
            limparClassesEfeito(camadaAnterior);
        }, 1000);

        if (contadorEl) contadorEl.textContent = `${indiceAtual + 1} / ${fotos.length}`;
        preCarregarProxima();
        agendarProximo();
    };

    const avancarFoto = () => {
        irParaIndiceFoto(indiceAtual + 1, true);
    };

    const navegarManual = (direcao, permitirLoop = true) => {
        if (fotos.length <= 1) return false;
        const step = direcao >= 0 ? 1 : -1;
        const destino = indiceAtual + step;
        if (!permitirLoop && (destino < 0 || destino >= fotos.length)) {
            return false;
        }
        if (!rodando) rodando = true;
        irParaIndiceFoto(destino, false);
        return true;
    };

    const sincronizarVideos = () => {
        wrap._multifotos.temVideo = fotos.some(ehVideoUrl);
        if (rodando && ehVideoUrl(fotos[indiceAtual]) && !camadas[slotAtivo].isVideo) {
            carregarNaCamada(camadas[slotAtivo], fotos[indiceAtual]);
            agendarProximo();
        }
    };

    const iniciar = () => {
        if (rodando) return;
        rodando = true;
        agendarProximo();
    };

    const pausar = () => {
        rodando = false;
        onCicloCompletoCb = null;
        clearTimeout(timer);
        timer = null;
        limparVideoSlot(camadas[0]);
        limparVideoSlot(camadas[1]);
        if (barraFillEl) {
            barraFillEl.style.animation = 'none';
        }
    };

    const destruir = () => {
        pausar();
        clearTimeout(timerLimparSaindo);
    };

    const setOnCicloCompleto = (cb) => {
        onCicloCompletoCb = typeof cb === 'function' ? cb : null;
    };

    wrap._multifotos = {
        iniciar,
        pausar,
        destruir,
        navegarManual,
        sincronizarVideos,
        setOnCicloCompleto,
        temVideo: fotos.some(ehVideoUrl)
    };
    return wrap;
}

function renderizarCarrossel() {
    const container = document.getElementById('carrossel-imagens');
    if (!container) return;
    pararTodosTimersMultifotos(container);
    container.innerHTML = '';

    // Sempre reseta para o primeiro slide para consistência com o array carregado se indiceImagem for inválido
    if (indiceImagem >= destaquesAtivos.length || indiceImagem < 0) {
        indiceImagem = 0;
    }

    // Filtra os destaques de acordo com as regras de agendamento (data/hora e dias da semana)
    destaquesAtivos = obterDestaquesFiltrados();

    destaquesAtivos.forEach((item, i) => {
        if (item.tipo === "copa") {
            // Slide da Copa do Mundo 2026 com dados da API
            const div = document.createElement('div');
            div.className = `slide-texto slide-copa-container ${i === 0 ? 'ativa' : ''}`;

            const finalizados = dadosJogosCopa.filter(g => g.finished === "TRUE" || g.time_elapsed === "finished");
            const aoVivo = dadosJogosCopa.filter(g => g.finished === "FALSE" && g.time_elapsed !== "notstarted");
            const proximos = dadosJogosCopa.filter(g => g.finished === "FALSE" && g.time_elapsed === "notstarted");

            // Ordenação estritamente cronológica por Data/Hora (MM/DD/YYYY HH:MM)
            const obterTimestampJogo = (localDateStr) => {
                if (!localDateStr) return 0;
                const partes = localDateStr.split(" ");
                if (partes.length < 2) return 0;
                const dataPartes = partes[0].split("/");
                const horaPartes = partes[1].split(":");
                if (dataPartes.length < 3 || horaPartes.length < 2) return 0;
                return new Date(
                    parseInt(dataPartes[2]), // ano
                    parseInt(dataPartes[0]) - 1, // mes
                    parseInt(dataPartes[1]), // dia
                    parseInt(horaPartes[0]), // hora
                    parseInt(horaPartes[1]) // minuto
                ).getTime();
            };

            finalizados.sort((a, b) => obterTimestampJogo(b.local_date) - obterTimestampJogo(a.local_date));
            proximos.sort((a, b) => obterTimestampJogo(a.local_date) - obterTimestampJogo(b.local_date));

            const topResultados = finalizados.slice(0, 3);
            
            // Lógica especial para garantir o próximo jogo do Brasil nas Próximas Partidas (limite expandido para 4)
            let topProximos = [];
            const nextBrazilGame = proximos.find(g => g.home_team_name_en === "Brazil" || g.away_team_name_en === "Brazil");
            
            if (nextBrazilGame) {
                const firstThree = proximos.slice(0, 3);
                const jaEstaNosPrimeiros = firstThree.some(g => g.id === nextBrazilGame.id);
                
                if (jaEstaNosPrimeiros) {
                    topProximos = proximos.slice(0, 4);
                } else {
                    topProximos = [...firstThree, nextBrazilGame];
                }
            } else {
                topProximos = proximos.slice(0, 4);
            }

            let htmlJogosAoVivo = '';
            if (aoVivo.length > 0) {
                htmlJogosAoVivo = `
                    <div class="copa-ao-vivo-secao">
                        <span class="copa-badge-aovivo">🔴 AO VIVO</span>
                        <div class="copa-jogos-aovivo-lista">
                            ${aoVivo.map(g => {
                                const isBr = g.home_team_name_en === "Brazil" || g.away_team_name_en === "Brazil";
                                return `
                                    <div class="copa-card-jogo aovivo ${isBr ? 'destaque-br' : ''}">
                                        <div class="copa-time">
                                            <span>${obterBandeiraCopa(g.home_team_name_en)}</span>
                                            <span class="nome-time">${obterAbreviacaoFIFA(g.home_team_name_en)}</span>
                                        </div>
                                        <div class="copa-placar aovivo">
                                            <span class="gols">${g.home_score}</span>
                                            <span class="vs">x</span>
                                            <span class="gols">${g.away_score}</span>
                                            <span class="tempo-jogo">${g.time_elapsed}'</span>
                                        </div>
                                        <div class="copa-time">
                                            <span class="nome-time">${obterAbreviacaoFIFA(g.away_team_name_en)}</span>
                                            <span>${obterBandeiraCopa(g.away_team_name_en)}</span>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `;
            }

            const htmlResultados = topResultados.map(g => {
                const isBr = g.home_team_name_en === "Brazil" || g.away_team_name_en === "Brazil";
                return `
                    <div class="copa-card-jogo ${isBr ? 'destaque-br' : ''}">
                        <div class="copa-time col-time-home">
                            <span>${obterBandeiraCopa(g.home_team_name_en)}</span>
                            <span class="nome-time">${obterAbreviacaoFIFA(g.home_team_name_en)}</span>
                        </div>
                        <div class="copa-placar">
                            <span class="gols">${g.home_score}</span>
                            <span class="vs">-</span>
                            <span class="gols">${g.away_score}</span>
                        </div>
                        <div class="copa-time col-time-away">
                            <span class="nome-time">${obterAbreviacaoFIFA(g.away_team_name_en)}</span>
                            <span>${obterBandeiraCopa(g.away_team_name_en)}</span>
                        </div>
                    </div>
                `;
            }).join('');

            const htmlProximos = topProximos.map(g => {
                const isBr = g.home_team_name_en === "Brazil" || g.away_team_name_en === "Brazil";
                return `
                    <div class="copa-card-jogo ${isBr ? 'destaque-br' : ''}">
                        <div class="copa-time col-time-home">
                            <span>${obterBandeiraCopa(g.home_team_name_en)}</span>
                            <span class="nome-time">${obterAbreviacaoFIFA(g.home_team_name_en)}</span>
                        </div>
                        <div class="copa-placar agendado">
                            <span class="data-jogo">${formatarDataJogoCopa(g.local_date, g.stadium_id)}</span>
                        </div>
                        <div class="copa-time col-time-away">
                            <span class="nome-time">${obterAbreviacaoFIFA(g.away_team_name_en)}</span>
                            <span>${obterBandeiraCopa(g.away_team_name_en)}</span>
                        </div>
                    </div>
                `;
            }).join('');

            div.innerHTML = `
                <div class="copa-widget-container">
                    <div class="copa-header">
                        <h2>🏆 COPA DO MUNDO FIFA 2026</h2>
                        <p>Acompanhamento de Resultados e Agenda</p>
                    </div>
                    ${htmlJogosAoVivo}
                    <div class="copa-colunas-container">
                        <div class="copa-coluna">
                            <h3>⚽ ÚLTIMOS JOGOS</h3>
                            <div class="copa-lista-jogos">
                                ${htmlResultados || '<p class="sem-jogos">Nenhum resultado recente.</p>'}
                            </div>
                        </div>
                        <div class="copa-coluna">
                            <h3>📅 PRÓXIMAS PARTIDAS</h3>
                            <div class="copa-lista-jogos">
                                ${htmlProximos || '<p class="sem-jogos">Nenhuma partida agendada.</p>'}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.appendChild(div);
        } else if (item.tipo === "brasileirao") {
            // Slide do Campeonato Brasileiro Série A (Opção 2: Jogos da Rodada + Tabela de Classificação)
            const div = document.createElement('div');
            div.className = `slide-texto slide-brasileirao-container ${i === 0 ? 'ativa' : ''}`;
            div.innerHTML = gerarHTMLSlideBrasileirao();
            container.appendChild(div);
        } else if (item.tipo === "voos") {
            // Slide do Informativo de Voos SITAER (P-53)
            const div = document.createElement('div');
            div.className = `slide-texto slide-voos-container ${i === 0 ? 'ativa' : ''}`;
            div.innerHTML = gerarHTMLSlideVoos();
            container.appendChild(div);
        } else if (item.tipo === "multifotos") {
            container.appendChild(criarSlideMultifotos(item, i === 0));
        } else if (item.tipo === "iframe" || item.tipo === "url") {
            // Slide contendo iframe/URL externa
            const iframe = document.createElement('iframe');
            iframe.src = item.url;
            iframe.className = i === 0 ? 'ativa' : '';
            iframe.style.border = 'none';
            iframe.style.width = '100%';
            iframe.style.height = '100%';
            iframe.style.background = '#ffffff';
            container.appendChild(iframe);
        } else if (item.url) {
            // Slide de vídeo ou imagem/GIF
            const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(item.url);
            if (isVideo) {
                const video = document.createElement('video');
                video.src = montarUrlMidiaCarrossel(item.url);
                video.className = i === 0 ? 'ativa' : '';
                video.autoplay = true;
                video.loop = false;
                video.muted = true;
                video.setAttribute('playsinline', '');
                video.setAttribute('webkit-playsinline', '');
                container.appendChild(video);
            } else {
                container.appendChild(criarSlideImagemComFundoBlur(item.url, i === 0));
            }
        } else if (item.texto) {
            // Slide de texto puro estilizado com auto-ajuste de fonte
            const div = document.createElement('div');
            div.className = `slide-texto slide-texto-livre ${i === 0 ? 'ativa' : ''}`;
            div.innerHTML = (item.titulo ? `<h3>${item.titulo}</h3>` : '') + `<p>${item.texto}</p>`;
            container.appendChild(div);
        }
    });
    renderizarIndicadoresCarrossel();
    atualizarLegenda(0);
    requestAnimationFrame(() => ajustarFonteSlidesTexto());

    // Se o primeiro slide for vídeo ou multifotos, inicia a reprodução
    const primeiroSlide = container.firstElementChild;
    if (primeiroSlide && primeiroSlide.tagName === 'VIDEO') {
        primeiroSlide.currentTime = 0;
        primeiroSlide.play().catch(e => console.log("Erro ao reproduzir primeiro vídeo:", e));
    } else if (primeiroSlide && primeiroSlide._multifotos) {
        primeiroSlide._multifotos.iniciar();
    }
}

/**
 * Renderiza as bolinhas indicadoras abaixo do carrossel e permite clicar para navegar
 */
function renderizarIndicadoresCarrossel() {
    const containerDots = document.getElementById('carrossel-indicadores');
    if (!containerDots) return;
    containerDots.innerHTML = '';

    if (!destaquesAtivos || destaquesAtivos.length <= 1) {
        containerDots.style.display = 'none';
        return;
    }

    containerDots.style.display = 'flex';
    destaquesAtivos.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carrossel-dot ${idx === indiceImagem ? 'ativa' : ''}`;
        dot.setAttribute('aria-label', `Ir para o banner ${idx + 1}`);
        dot.onclick = () => irParaSlideManual(idx);
        containerDots.appendChild(dot);
    });
}

function atualizarIndicadoresCarrossel(index) {
    const dots = document.querySelectorAll('#carrossel-indicadores .carrossel-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('ativa', i === index);
    });
}

function irParaSlideManual(novoIndice) {
    const slides = document.querySelectorAll('#carrossel-imagens > *');
    if (slides.length === 0 || novoIndice === indiceImagem) return;
    clearTimeout(timerCarrossel);
    const delta = (novoIndice - indiceImagem + slides.length) % slides.length;
    mudarSlide(delta);
    iniciarCarrossel();
}

/**
 * Altera o slide ativo na tela infinitamente na direção escolhida
 * @param {number} direcao - Direção do slide (1 para frente, -1 para trás)
 */
function ajustarAlturaCarrosselMobile(slide) {
    const wrapper = document.querySelector('.carrossel-wrapper');
    if (wrapper) {
        wrapper.style.removeProperty('height');
    }
}

// Ouvinte de resize para ajustar a altura dinamicamente ao redimensionar a tela
window.addEventListener('resize', () => {
    const slides = document.querySelectorAll('#carrossel-imagens > *');
    if (slides.length > 0 && indiceImagem < slides.length) {
        ajustarAlturaCarrosselMobile(slides[indiceImagem]);
    }
});

function aplicarTransicaoSemPiscar(slides, slideAnterior, novoSlide) {
    slides.forEach(s => {
        if (s !== slideAnterior) s.classList.remove('saindo');
    });
    if (slideAnterior && slideAnterior !== novoSlide) {
        slideAnterior.classList.add('saindo');
        slideAnterior.classList.remove('ativa');
        clearTimeout(slideAnterior._timerSaindo);
        slideAnterior._timerSaindo = setTimeout(() => {
            slideAnterior.classList.remove('saindo');
        }, 950);
    }
    if (novoSlide) {
        novoSlide.classList.remove('saindo');
        novoSlide.classList.add('ativa');
    }
}

function mudarSlide(direcao) {
    const slides = document.querySelectorAll('#carrossel-imagens > *');
    if (slides.length === 0) return;

    // Garante que o indiceImagem esteja dentro dos limites
    if (indiceImagem >= slides.length || indiceImagem < 0) {
        indiceImagem = 0;
    }

    // Pausa e limpa o evento onended/onerror do vídeo ativo anterior
    const slideAnterior = slides[indiceImagem];
    if (slideAnterior && slideAnterior.tagName === 'VIDEO') {
        slideAnterior.pause();
        slideAnterior.onended = null;
        slideAnterior.onerror = null;
    }

    indiceImagem = (indiceImagem + direcao + slides.length) % slides.length;
    
    // Checagem de segurança pós-incremento
    if (indiceImagem >= slides.length || indiceImagem < 0) {
        indiceImagem = 0;
    }

    const novoSlide = slides[indiceImagem];
    if (slideAnterior && slideAnterior !== novoSlide && slideAnterior._multifotos) {
        slideAnterior._multifotos.pausar();
    }
    if (novoSlide) {
        aplicarTransicaoSemPiscar(slides, slideAnterior, novoSlide);
        ajustarAlturaCarrosselMobile(novoSlide);

        // Se o slide de imagem falhou antes, tenta recarregar automaticamente ao voltar a ele
        const imgSlide = novoSlide.tagName === 'IMG' ? novoSlide : novoSlide.querySelector('.slide-imagem-frente');
        if (imgSlide && imgSlide.dataset.falhou === 'true' && imgSlide.dataset.urlOriginal) {
            imgSlide.dataset.tentativas = '0';
            imgSlide.src = montarUrlMidiaCarrossel(imgSlide.dataset.urlOriginal, Date.now());
        }

        // Se o novo slide for vídeo, reinicia e reproduz
        if (novoSlide.tagName === 'VIDEO') {
            novoSlide.currentTime = 0;
            novoSlide.play().catch(e => console.log("Erro ao reproduzir vídeo:", e));
        } else if (novoSlide._multifotos) {
            novoSlide._multifotos.iniciar();
        }
    }

    atualizarLegenda(indiceImagem);
}

/**
 * Realiza a mudança manual de slide ao clicar nas setas de navegação
 */
function mudarSlideManual(direcao) {
    const slides = document.querySelectorAll('#carrossel-imagens > *');
    const slideAtual = slides[indiceImagem];
    if (slideAtual && slideAtual._multifotos && typeof slideAtual._multifotos.navegarManual === 'function') {
        const navegouInterno = slideAtual._multifotos.navegarManual(direcao, slides.length <= 1);
        if (navegouInterno) {
            clearTimeout(timerCarrossel);
            iniciarCarrossel();
            return;
        }
    }
    clearTimeout(timerCarrossel);
    mudarSlide(direcao);
    iniciarCarrossel();
}

/**
 * Gerencia o loop temporal do carrossel considerando o tempo configurado por slide
 * Se o slide atual for um vídeo, aguarda sua conclusão natural para avançar.
 */
function iniciarCarrossel() {
    clearTimeout(timerCarrossel);

    const slides = document.querySelectorAll('#carrossel-imagens > *');
    if (slides.length === 0) return;

    if (indiceImagem >= slides.length || indiceImagem < 0) {
        indiceImagem = 0;
    }

    const slideAtual = slides[indiceImagem];
    if (!slideAtual) return;
    
    ajustarAlturaCarrosselMobile(slideAtual);

    if (slideAtual.tagName === 'VIDEO') {
        slideAtual.loop = false;
        slideAtual.onended = () => {
            mudarSlide(1);
            iniciarCarrossel();
        };
        slideAtual.onerror = () => {
            console.warn("Erro ao reproduzir vídeo no carrossel, pulando slide...");
            mudarSlide(1);
            iniciarCarrossel();
        };

        // Fallback de segurança: se o vídeo travar ou for muito longo, muda após o tempo limite
        const tempoSeguranca = CONFIG_GLOBAL.sistemas.limiteTempoVideoMs || 60000;
        timerCarrossel = setTimeout(() => {
            mudarSlide(1);
            iniciarCarrossel();
        }, tempoSeguranca);
    } else {
        // Se for imagem, multifotos ou texto, usa o temporizador configurado
        const item = destaquesAtivos[indiceImagem];
        if (item && item.tipo === 'multifotos' && !item.tempo && slideAtual._multifotos && slideAtual._multifotos.temVideo && slides.length > 1) {
            slideAtual._multifotos.setOnCicloCompleto(() => {
                mudarSlide(1);
                iniciarCarrossel();
            });
            const qtdMidias = Array.isArray(item.fotos) && item.fotos.length > 0 ? item.fotos.length : 1;
            const limiteSeguranca = qtdMidias * (CONFIG_GLOBAL.sistemas.limiteTempoVideoMs || 60000);
            timerCarrossel = setTimeout(() => {
                mudarSlide(1);
                iniciarCarrossel();
            }, limiteSeguranca);
        } else {
            if (slideAtual._multifotos) slideAtual._multifotos.setOnCicloCompleto(null);
            let tempoAtual = (item && item.tempo) || CONFIG_GLOBAL.sistemas.intervaloCarrosselPadraoMs || 10000;
            if (item && item.tipo === 'multifotos' && !item.tempo) {
                const qtdFotos = Array.isArray(item.fotos) && item.fotos.length > 0 ? item.fotos.length : 1;
                const intervFoto = Math.max(1500, parseInt(item.intervaloFotoMs, 10) || 4000);
                tempoAtual = Math.max(qtdFotos * intervFoto, CONFIG_GLOBAL.sistemas.intervaloCarrosselPadraoMs || 5000);
            }
            timerCarrossel = setTimeout(() => {
                mudarSlide(1);
                iniciarCarrossel();
            }, tempoAtual);
        }
    }
}

/**
 * Atualiza o painel inferior de legenda e as bolinhas indicadoras com base no slide selecionado
 */
function atualizarLegenda(index) {
    atualizarIndicadoresCarrossel(index);
    if (index >= destaquesAtivos.length || index < 0) return;
    const item = destaquesAtivos[index];
    const elLegenda = document.getElementById('legenda-imagem');
    if (elLegenda) {
        if (item && item.legenda) {
            elLegenda.textContent = item.legenda;
            elLegenda.style.display = 'block';
        } else {
            elLegenda.style.display = 'none';
        }
    }
}

// =========================================================================
// 🌟 SEGUNDO CARROSSEL — NOVO DESTAQUE (LADO A LADO NA TV 47")
// =========================================================================

let indiceImagem2 = 0;
let timerCarrossel2;
let destaquesAtivos2 = [];

function renderizarCarrossel2() {
    const container = document.getElementById('carrossel-imagens-2');
    if (!container) return;
    pararTodosTimersMultifotos(container);
    container.innerHTML = '';

    destaquesAtivos2 = obterDestaquesFiltradosLista(destaques2);
    if (indiceImagem2 >= destaquesAtivos2.length || indiceImagem2 < 0) {
        indiceImagem2 = 0;
    }

    destaquesAtivos2.forEach((item, i) => {
        if (item.tipo === "brasileirao") {
            const div = document.createElement('div');
            div.className = `slide-texto slide-brasileirao-container ${i === 0 ? 'ativa' : ''}`;
            div.innerHTML = gerarHTMLSlideBrasileirao();
            container.appendChild(div);
        } else if (item.tipo === "voos") {
            const div = document.createElement('div');
            div.className = `slide-texto slide-voos-container ${i === 0 ? 'ativa' : ''}`;
            div.innerHTML = gerarHTMLSlideVoos();
            container.appendChild(div);
        } else if (item.tipo === "multifotos") {
            container.appendChild(criarSlideMultifotos(item, i === 0));
        } else if (item.tipo === "iframe" || item.tipo === "url") {
            const iframe = document.createElement('iframe');
            iframe.src = item.url;
            iframe.className = i === 0 ? 'ativa' : '';
            iframe.style.border = 'none';
            iframe.style.width = '100%';
            iframe.style.height = '100%';
            iframe.style.background = '#ffffff';
            container.appendChild(iframe);
        } else if (item.url) {
            const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(item.url);
            if (isVideo) {
                const video = document.createElement('video');
                video.src = montarUrlMidiaCarrossel(item.url);
                video.className = i === 0 ? 'ativa' : '';
                video.autoplay = true;
                video.loop = false;
                video.muted = true;
                video.setAttribute('playsinline', '');
                video.setAttribute('webkit-playsinline', '');
                container.appendChild(video);
            } else {
                container.appendChild(criarSlideImagemComFundoBlur(item.url, i === 0));
            }
        } else if (item.texto) {
            const div = document.createElement('div');
            div.className = `slide-texto slide-texto-livre ${i === 0 ? 'ativa' : ''}`;
            div.innerHTML = (item.titulo ? `<h3>${item.titulo}</h3>` : '') + `<p>${item.texto}</p>`;
            container.appendChild(div);
        }
    });

    renderizarIndicadoresCarrossel2();
    atualizarLegenda2(0);
    requestAnimationFrame(() => ajustarFonteSlidesTexto());

    const primeiroSlide = container.firstElementChild;
    if (primeiroSlide && primeiroSlide.tagName === 'VIDEO') {
        primeiroSlide.currentTime = 0;
        primeiroSlide.play().catch(e => console.log("Erro ao reproduzir primeiro vídeo (Carrossel 2):", e));
    } else if (primeiroSlide && primeiroSlide._multifotos) {
        primeiroSlide._multifotos.iniciar();
    }
}

function renderizarIndicadoresCarrossel2() {
    const containerDots = document.getElementById('carrossel-indicadores-2');
    if (!containerDots) return;
    containerDots.innerHTML = '';

    if (!destaquesAtivos2 || destaquesAtivos2.length <= 1) {
        containerDots.style.display = 'none';
        return;
    }

    containerDots.style.display = 'flex';
    destaquesAtivos2.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `carrossel-dot ${idx === indiceImagem2 ? 'ativa' : ''}`;
        dot.setAttribute('aria-label', `Ir para o banner ${idx + 1} do segundo carrossel`);
        dot.onclick = () => irParaSlideManual2(idx);
        containerDots.appendChild(dot);
    });
}

function atualizarIndicadoresCarrossel2(index) {
    const dots = document.querySelectorAll('#carrossel-indicadores-2 .carrossel-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('ativa', i === index);
    });
}

function irParaSlideManual2(novoIndice) {
    const slides = document.querySelectorAll('#carrossel-imagens-2 > *');
    if (slides.length === 0 || novoIndice === indiceImagem2) return;
    clearTimeout(timerCarrossel2);
    const delta = (novoIndice - indiceImagem2 + slides.length) % slides.length;
    mudarSlide2(delta);
    iniciarCarrossel2();
}

function mudarSlide2(direcao) {
    const slides = document.querySelectorAll('#carrossel-imagens-2 > *');
    if (slides.length === 0) return;

    if (indiceImagem2 >= slides.length || indiceImagem2 < 0) indiceImagem2 = 0;

    const slideAnterior = slides[indiceImagem2];
    if (slideAnterior && slideAnterior.tagName === 'VIDEO') {
        slideAnterior.pause();
        slideAnterior.onended = null;
        slideAnterior.onerror = null;
    }

    indiceImagem2 = (indiceImagem2 + direcao + slides.length) % slides.length;
    if (indiceImagem2 >= slides.length || indiceImagem2 < 0) indiceImagem2 = 0;

    const novoSlide = slides[indiceImagem2];
    if (slideAnterior && slideAnterior !== novoSlide && slideAnterior._multifotos) {
        slideAnterior._multifotos.pausar();
    }
    if (novoSlide) {
        aplicarTransicaoSemPiscar(slides, slideAnterior, novoSlide);
        const imgSlide2 = novoSlide.tagName === 'IMG' ? novoSlide : novoSlide.querySelector('.slide-imagem-frente');
        if (imgSlide2 && imgSlide2.dataset.falhou === 'true' && imgSlide2.dataset.urlOriginal) {
            imgSlide2.dataset.tentativas = '0';
            imgSlide2.src = montarUrlMidiaCarrossel(imgSlide2.dataset.urlOriginal, Date.now());
        }
        if (novoSlide.tagName === 'VIDEO') {
            novoSlide.currentTime = 0;
            novoSlide.play().catch(e => console.log("Erro ao reproduzir vídeo (Carrossel 2):", e));
        } else if (novoSlide._multifotos) {
            novoSlide._multifotos.iniciar();
        }
    }

    atualizarLegenda2(indiceImagem2);
}

function mudarSlideManual2(direcao) {
    const slides = document.querySelectorAll('#carrossel-imagens-2 > *');
    const slideAtual = slides[indiceImagem2];
    if (slideAtual && slideAtual._multifotos && typeof slideAtual._multifotos.navegarManual === 'function') {
        const navegouInterno = slideAtual._multifotos.navegarManual(direcao, slides.length <= 1);
        if (navegouInterno) {
            clearTimeout(timerCarrossel2);
            iniciarCarrossel2();
            return;
        }
    }
    clearTimeout(timerCarrossel2);
    mudarSlide2(direcao);
    iniciarCarrossel2();
}

function iniciarCarrossel2() {
    clearTimeout(timerCarrossel2);
    const slides = document.querySelectorAll('#carrossel-imagens-2 > *');
    if (slides.length === 0) return;

    if (indiceImagem2 >= slides.length || indiceImagem2 < 0) indiceImagem2 = 0;
    const slideAtual = slides[indiceImagem2];
    if (!slideAtual) return;

    if (slideAtual.tagName === 'VIDEO') {
        slideAtual.loop = false;
        slideAtual.onended = () => {
            mudarSlide2(1);
            iniciarCarrossel2();
        };
        slideAtual.onerror = () => {
            mudarSlide2(1);
            iniciarCarrossel2();
        };
        const tempoSeguranca = CONFIG_GLOBAL.sistemas.limiteTempoVideoMs || 60000;
        timerCarrossel2 = setTimeout(() => {
            mudarSlide2(1);
            iniciarCarrossel2();
        }, tempoSeguranca);
    } else {
        const item = destaquesAtivos2[indiceImagem2];
        if (item && item.tipo === 'multifotos' && !item.tempo && slideAtual._multifotos && slideAtual._multifotos.temVideo && slides.length > 1) {
            slideAtual._multifotos.setOnCicloCompleto(() => {
                mudarSlide2(1);
                iniciarCarrossel2();
            });
            const qtdMidias = Array.isArray(item.fotos) && item.fotos.length > 0 ? item.fotos.length : 1;
            const limiteSeguranca = qtdMidias * (CONFIG_GLOBAL.sistemas.limiteTempoVideoMs || 60000);
            timerCarrossel2 = setTimeout(() => {
                mudarSlide2(1);
                iniciarCarrossel2();
            }, limiteSeguranca);
        } else {
            if (slideAtual._multifotos) slideAtual._multifotos.setOnCicloCompleto(null);
            let tempoAtual = (item && item.tempo) || CONFIG_GLOBAL.sistemas.intervaloCarrosselPadraoMs || 10000;
            if (item && item.tipo === 'multifotos' && !item.tempo) {
                const qtdFotos = Array.isArray(item.fotos) && item.fotos.length > 0 ? item.fotos.length : 1;
                const intervFoto = Math.max(1500, parseInt(item.intervaloFotoMs, 10) || 4000);
                tempoAtual = Math.max(qtdFotos * intervFoto, CONFIG_GLOBAL.sistemas.intervaloCarrosselPadraoMs || 5000);
            }
            timerCarrossel2 = setTimeout(() => {
                mudarSlide2(1);
                iniciarCarrossel2();
            }, tempoAtual);
        }
    }
}

function atualizarLegenda2(index) {
    atualizarIndicadoresCarrossel2(index);
    if (index >= destaquesAtivos2.length || index < 0) return;
    const item = destaquesAtivos2[index];
    const elLegenda = document.getElementById('legenda-imagem-2');
    if (elLegenda) {
        if (item && item.legenda) {
            elLegenda.textContent = item.legenda;
            elLegenda.style.display = 'block';
        } else {
            elLegenda.style.display = 'none';
        }
    }
}


// =========================================================================
// 🌦️ INTEGRAÇÃO DA PREVISÃO DO TEMPO (API OPEN-METEO)
// =========================================================================

/**
 * Consulta a API climática aberta com base nas coordenadas globais e preenche o widget
 */
async function buscarPrevisaoHorizontal() {
    const lat = CONFIG_GLOBAL.clima.latitude;
    const lon = CONFIG_GLOBAL.clima.longitude;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=America%2FSao_Paulo`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // 1. Atualiza as informações climáticas de hoje (bloco principal)
        const hojeEl = document.querySelector('.item-clima.hoje') || document.querySelector('.item-clima');
        if (hojeEl) {
            hojeEl.classList.add('hoje');
            document.getElementById('data-hoje').innerText = new Date().toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '').toUpperCase();
            document.getElementById('icone-atual').innerText = traduzirWMO(data.current.weather_code).icone;
            document.getElementById('temp-atual').innerHTML = `${Math.round(data.current.temperature_2m)}°`;

            const ventoAtualEl = document.getElementById('vento-atual');
            if (ventoAtualEl) {
                ventoAtualEl.innerHTML = `💨 ${Math.round(data.current.wind_speed_10m)} km/h`;
            }
        }

        // 2. Renderiza a previsão compacta horizontal para os próximos 6 dias
        const containerSemana = document.getElementById('previsao-semana');
        if (containerSemana) {
            containerSemana.innerHTML = '';
            for (let i = 1; i <= 6; i++) {
                if (!data.daily.time[i]) break;

                const dataDia = new Date(data.daily.time[i] + "T00:00:00");
                const diaSemana = dataDia.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '').toUpperCase();
                const max = Math.round(data.daily.temperature_2m_max[i]);
                const min = Math.round(data.daily.temperature_2m_min[i]);
                const windMax = Math.round(data.daily.wind_speed_10m_max[i]);
                const infoClima = traduzirWMO(data.daily.weather_code[i]);

                const div = document.createElement('div');
                div.className = 'item-clima';
                div.innerHTML = `
                    <span class="dia-nome">${diaSemana}</span>
                    <span class="icone">${infoClima.icone}</span>
                    <span class="temps">${max}° <span>/ ${min}°</span></span>
                    <span class="vento">💨 ${windMax} km/h</span>
                `;
                containerSemana.appendChild(div);
            }
        }

    } catch (error) {
        console.error("Erro ao buscar previsão do tempo:", error);
    }
}

/**
 * Traduz o código WMO retornado pela API climática para um texto e um emoji visual condizente
 * @param {number} code - Código climático oficial WMO
 * @returns {object} Objeto com o texto descritivo e o emoji (ícone) do clima correspondente
 */
function traduzirWMO(code) {
    const mapa = {
        0: { texto: "Limpo", icone: "☀️" },
        1: { texto: "Parc. Nublado", icone: "🌤️" },
        2: { texto: "Nublado", icone: "⛅" },
        3: { texto: "Encoberto", icone: "☁️" },
        45: { texto: "Nevoeiro", icone: "🌫️" },
        51: { texto: "Garoa", icone: "🌦️" },
        61: { texto: "Chuva", icone: "🌧️" },
        80: { texto: "Pancadas", icone: "🚿" },
        95: { texto: "Tempestade", icone: "⛈️" }
    };
    return mapa[code] || { texto: "--", icone: "🌥️" };
}


// =========================================================================
// 📊 GRÁFICO E INTEGRAÇÃO DE VOTOS (GOOGLE SHEETS)
// =========================================================================

/**
 * Gera os QR codes necessários para interações a partir do link no CONFIG_GLOBAL
 */
function gerarQRCodes() {
    const tamanho = CONFIG_GLOBAL.votacao.tamanhoQRCode;
    const urlDestino = CONFIG_GLOBAL.votacao.urlBoasVindas || CONFIG_GLOBAL.votacao.urlInteracaoForm;
    const urlQRCode = `https://api.qrserver.com/v1/create-qr-code/?size=${tamanho}x${tamanho}&data=${encodeURIComponent(urlDestino)}&bgcolor=ffffff&color=006837&margin=6`;

    const containerQR = document.getElementById('qr-interacao');
    if (containerQR) {
        containerQR.innerHTML = `<img src="${urlQRCode}" alt="QR Code Votação" width="${tamanho}" height="${tamanho}">`;
    }
}

/**
 * Consulta a Planilha Google estruturada via biblioteca gviz e renderiza o gráfico de pizza dos votos
 */
async function carregarGraficoVotacao() {
    // Registra o plugin de labels para o ChartJS
    Chart.register(ChartDataLabels);

    const sheetId = CONFIG_GLOBAL.votacao.sheetId;
    const sheetName = CONFIG_GLOBAL.votacao.sheetName;
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;

    const loadingEl = document.getElementById('grafico-loading');
    const canvas = document.getElementById('pieChart');

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Falha no acesso à planilha.');

        const text = await response.text();
        // Remove a casca Javascript inserida pelo Google gviz para ler o JSON puro
        const jsonString = text.substring(47).slice(0, -2);
        const data = JSON.parse(jsonString);
        const rows = data.table.rows;

        if (!rows || rows.length === 0) throw new Error('Nenhuma resposta ativa na planilha.');

        // Executa a contagem simples de votos acumulados por opção
        const contagemVotos = {};
        const indexColunaVoto = CONFIG_GLOBAL.votacao.voteColumnIndex;

        rows.forEach(row => {
            const cell = row.c[indexColunaVoto];
            if (cell && cell.v !== null && cell.v !== undefined) {
                const voto = String(cell.v).trim();
                if (voto) {
                    contagemVotos[voto] = (contagemVotos[voto] || 0) + 1;
                }
            }
        });

        // Ordena o ranking por maior número de votos
        const ranking = Object.entries(contagemVotos).sort((a, b) => b[1] - a[1]);
        rankingVotosFilmesGlobal = ranking;
        if (typeof renderizarFaixaFilmes === 'function' && filmesVotacaoLista.length > 0) {
            renderizarFaixaFilmes(filmesVotacaoLista);
        }

        // Mapeia o ranking adicionando a classificação (1º, 2º, 3º...) para exibição no gráfico/legenda
        const rankingPosicionado = ranking.map((item, index) => {
            const pos = index + 1;
            return [`${pos}º ${item[0]}`, item[1]];
        });

        const labels = rankingPosicionado.map(item => item[0]);
        const values = rankingPosicionado.map(item => item[1]);

        // Mantém apenas os 3 itens mais votados para exibição na legenda
        const top3 = labels.slice(0, 3);
        const totalVotos = values.reduce((a, b) => a + b, 0);

        if (labels.length === 0) throw new Error('Nenhum voto elegível encontrado.');

        // Reseta o canvas destruindo a instância de gráfico antiga para evitar bugs de hover
        if (window.pieChartInstance) {
            window.pieChartInstance.destroy();
        }

        if (loadingEl) loadingEl.style.display = 'none';
        if (canvas) canvas.style.display = 'block';

        // Atualiza o título do card para incluir a contagem total de votos de forma limpa e sem ocupar espaço do canvas
        const elTitulo = document.getElementById('votacao-titulo');
        if (elTitulo) {
            elTitulo.innerText = `${CONFIG_GLOBAL.textos.rotuloVotacaoFilme} (${totalVotos} votos)`;
        }

        // Inicializa o novo gráfico de pizza
        window.pieChartInstance = new Chart(canvas, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: CONFIG_GLOBAL.votacao.coresGrafico,
                    borderWidth: 2,
                    borderColor: '#ffffff',
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    datalabels: {
                        color: '#fff',
                        anchor: 'center',
                        align: 'center',
                        font: { size: 12, weight: 'bold' },
                        formatter: (value, ctx) => {
                            // Exibe o número de votos diretamente na fatia correspondente
                            return value > 0 ? value : '';
                        }
                    },
                    legend: {
                        display: false // Oculta a legenda interna do Chart.js para usarmos nossa legenda HTML customizada e responsiva
                    },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => {
                                const label = ctx.label || '';
                                const value = ctx.raw || 0;
                                const porcentagem = totalVotos > 0 ? Math.round((value / totalVotos) * 100) : 0;
                                return `${label}: ${value} (${porcentagem}%)`;
                            }
                        }
                    },
                    title: {
                        display: false // Oculta o título do ChartJS pois já atualizamos o título do card HTML principal
                    }
                },
                layout: {
                    padding: { top: 2, bottom: 2, right: 2, left: 2 }
                }
            }
        });

        // Gera e injeta a legenda HTML customizada (empilhada verticalmente no mobile, horizontal no PC)
        const containerLegenda = document.getElementById('grafico-legenda-custom');
        if (containerLegenda) {
            containerLegenda.innerHTML = '';
            top3.forEach((label) => {
                const idxOriginal = labels.indexOf(label);
                if (idxOriginal !== -1) {
                    const cor = CONFIG_GLOBAL.votacao.coresGrafico[idxOriginal % CONFIG_GLOBAL.votacao.coresGrafico.length];

                    const item = document.createElement('div');
                    item.className = 'legenda-item';

                    const spanCor = document.createElement('span');
                    spanCor.className = 'legenda-cor';
                    spanCor.style.backgroundColor = cor;

                    const spanTexto = document.createElement('span');
                    spanTexto.className = 'legenda-texto';
                    spanTexto.innerText = label;

                    item.appendChild(spanCor);
                    item.appendChild(spanTexto);
                    containerLegenda.appendChild(item);
                }
            });
        }

    } catch (err) {
        console.warn("Monitoramento de votos:", err.message);
    }
}


// =========================================================================
// 🔐 CONTROLE DA ÁREA ADMINISTRATIVA (COBEL ADMIN)
// =========================================================================

/**
 * Abre o popup solicitando a senha de administração desfocando o fundo do painel
 */
function cobelAbrirAcesso() {
    const popup = document.getElementById('cobel-popup-senha');
    const campo = document.getElementById('cobel-campo-senha');
    const painel = document.getElementById('cobel-painel-principal');

    if (popup && painel) {
        popup.style.display = 'flex';
        painel.style.filter = 'blur(6px)';
        if (campo) {
            campo.value = '';
            campo.focus();
        }
    }
}

/**
 * Fecha o popup de senha restaurando o foco visual da página principal
 */
function cobelFecharAcesso() {
    const popup = document.getElementById('cobel-popup-senha');
    const painel = document.getElementById('cobel-painel-principal');

    if (popup && painel) {
        popup.style.display = 'none';
        painel.style.filter = 'none';
    }
}

/**
 * Fecha a tela de administração e retorna ao painel principal
 */
function cobelSairAdmin() {
    const telaAdmin = document.getElementById('cobel-tela-admin');
    if (telaAdmin) {
        telaAdmin.style.display = 'none';
    }
    // Recarrega a exibição do dashboard para garantir que as alterações salvas apareçam na tela
    inicializarTextosInterface();
    renderizarProgramacao();
    renderizarCarrossel();
    const _trSair = resolverTemaAtivoDashboard();
    aplicarTemaEventoDashboard(_trSair.tema, _trSair.intensidade);
}

/**
 * Valida a senha inserida contra o hash da configuração global e ativa a tela administrativa
 */
function cobelVerificarSenha() {
    const campo = document.getElementById('cobel-campo-senha');
    const telaAdmin = document.getElementById('cobel-tela-admin');

    if (!campo || !telaAdmin) return;

    if (campo.value === CONFIG_GLOBAL.seguranca.senhaAdmin) {
        cobelFecharAcesso();
        telaAdmin.style.display = 'flex'; // Usar flex para que as abas se comportem corretamente no layout vertical e permita rolagem
        cobelPopulaFormularios();
        cobelGerarLogsLocais();
    } else {
        alert('Senha incorreta!');
        campo.value = '';
        campo.focus();
    }
}

/**
 * Controla a navegação das abas da administração
 */
function cobelAbrirAba(evt, tabId) {
    const conteudos = document.querySelectorAll('.cobel-tab-conteudo');
    conteudos.forEach(c => c.classList.remove('active'));

    const links = document.querySelectorAll('.cobel-tab-link');
    links.forEach(l => l.classList.remove('active'));

    const tabElement = document.getElementById(tabId);
    if (tabElement) tabElement.classList.add('active');
    if (evt) evt.currentTarget.classList.add('active');

    if (tabId === 'tab-carrossel') {
        cobelCarregarMidiasGithub(false);
    } else if (tabId === 'tab-midias') {
        cobelCarregarMidiasGithub(false);
        cobelRenderizarOrgMidias();
    } else if (tabId === 'tab-sensor-fila') {
        cobelInicializarUiSensorAdmin();
    }
}

let cobelMidiasGithubCache = [];
let cobelMidiasGithubCarregado = false;
let cobelMidiasGithubCarregando = false;

/**
 * Ajusta automaticamente o tamanho da fonte de todos os banners de texto puro (.slide-texto-livre)
 * para que textos curtos fiquem grandes/legíveis na TV e textos longos caibam 100% sem cortar.
 */
function ajustarFonteSlideTextoIndividual(slide) {
    if (!slide) return;
    const w = slide.clientWidth;
    const h = slide.clientHeight;
    if (w < 40 || h < 40) return;

    const h3 = slide.querySelector('h3');
    const p = slide.querySelector('p');
    if (!h3 && !p) return;

    // Tamanhos base proporcionais à largura do card
    const baseH3 = Math.min(48, Math.max(20, w * 0.056));
    const baseP = Math.min(34, Math.max(15, w * 0.036));

    const aplicarEscala = (escala) => {
        if (h3) {
            h3.style.fontSize = `${Math.max(13, baseH3 * escala).toFixed(1)}px`;
            h3.style.marginBottom = `${Math.max(4, Math.round(12 * escala))}px`;
            h3.style.lineHeight = '1.2';
        }
        if (p) {
            p.style.fontSize = `${Math.max(11, baseP * escala).toFixed(1)}px`;
            p.style.lineHeight = escala < 0.65 ? '1.3' : '1.45';
            p.style.margin = '0';
        }
    };

    const cabe = () => (slide.scrollHeight <= slide.clientHeight + 2) && (slide.scrollWidth <= slide.clientWidth + 2);

    // Tenta primeiro no tamanho cheio (1.0)
    aplicarEscala(1.0);
    if (cabe()) return;

    // Busca binária rápida entre 0.30 e 1.0 para encontrar a maior fonte que cabe perfeitamente
    let lo = 0.30;
    let hi = 1.0;
    let melhor = lo;
    for (let step = 0; step < 10; step++) {
        const mid = (lo + hi) / 2;
        aplicarEscala(mid);
        if (cabe()) {
            melhor = mid;
            lo = mid;
        } else {
            hi = mid;
        }
    }
    aplicarEscala(melhor);
}

function ajustarFonteSlidesTexto() {
    document.querySelectorAll('.slide-texto.slide-texto-livre').forEach(slide => {
        ajustarFonteSlideTextoIndividual(slide);
    });
}

window.addEventListener('resize', () => {
    clearTimeout(window._cobelResizeTextoTimer);
    window._cobelResizeTextoTimer = setTimeout(ajustarFonteSlidesTexto, 150);
});

/**
 * Busca a lista real de arquivos de mídia da pasta imagens/ no GitHub (via GET)
 * para popular o seletor de mídias nos cards do Carrossel Admin
 */
async function cobelCarregarMidiasGithub(forcar = false) {
    if (cobelMidiasGithubCarregando) return;
    if (cobelMidiasGithubCarregado && !forcar) return;

    const { owner, repo, branch, token } = cobelObterCredenciaisGithubAdmin();
    const statusEl = document.getElementById('cobel-midias-github-status');

    cobelMidiasGithubCarregando = true;
    if (statusEl) statusEl.textContent = '⏳ Buscando lista de mídias na pasta imagens/ do GitHub...';

    try {
        const url = `https://api.github.com/repos/${owner}/${repo}/contents/imagens?ref=${encodeURIComponent(branch)}&_cb=${Date.now()}`;
        const headers = { 'Accept': 'application/vnd.github.v3+json' };
        if (token) headers['Authorization'] = `token ${token}`;

        let resp = await fetch(url, { headers, cache: 'no-store' });
        // Se o token salvo estiver expirado/inválido (401/403), tenta consulta pública sem token
        if (!resp.ok && token && (resp.status === 401 || resp.status === 403)) {
            resp = await fetch(url, { headers: { 'Accept': 'application/vnd.github.v3+json' }, cache: 'no-store' });
        }
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const itens = await resp.json();
        if (!Array.isArray(itens)) throw new Error('Resposta inesperada do GitHub.');

        const rxMidia = /\.(jpg|jpeg|png|gif|webp|svg|mp4|webm|ogg|mov)$/i;
        const rxVideo = /\.(mp4|webm|ogg|mov)$/i;

        cobelMidiasGithubCache = itens
            .filter(it => it && it.type === 'file' && rxMidia.test(it.name))
            .map(it => ({
                name: it.name,
                path: `imagens/${it.name}`,
                localUrl: `imagens/${encodeURIComponent(it.name)}`,
                rawUrl: it.download_url || '',
                previewUrl: `imagens/${encodeURIComponent(it.name)}`,
                sha: it.sha || '',
                size: Number(it.size) || 0,
                isVideo: rxVideo.test(it.name)
            }))
            .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }));

        cobelMidiasGithubCarregado = true;
        if (statusEl) {
            statusEl.textContent = `✅ ${cobelMidiasGithubCache.length} arquivo(s) de mídia carregado(s) da pasta imagens/ no GitHub.`;
        }
        // Preserva edições atuais em tela antes de re-renderizar os seletores
        if (document.querySelectorAll('#carrossel-lista-cards .cobel-carrossel-card').length > 0) {
            try { cobelLerListasDaMemoriaHTML(); } catch (e) {}
        }
        cobelCarrosselRenderLista();
        if (document.getElementById('cobel-modal-midias')?.classList.contains('aberto')) {
            cobelRenderizarGradeMidias();
        }
        cobelRenderizarOrgMidias();
    } catch (err) {
        console.warn('Não foi possível listar pasta imagens/ do GitHub:', err);
        if (statusEl) {
            statusEl.textContent = `⚠️ Não foi possível listar imagens/ no GitHub (${err.message}). Você ainda pode digitar o caminho manualmente.`;
        }
        const orgGrid = document.getElementById('cobel-org-midias-grid');
        if (orgGrid && !cobelMidiasGithubCarregado) {
            orgGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:28px; color:#b91c1c; font-weight:600;">⚠️ Não foi possível carregar as mídias do GitHub (${err.message}). Clique em "🔄 Atualizar Lista" para tentar novamente.</div>`;
        }
    } finally {
        cobelMidiasGithubCarregando = false;
    }
}

let cobelGaleriaSlideIndexAlvo = null;
let cobelGaleriaFiltroTipo = 'todos';
let cobelGaleriaFonteAtiva = 'github'; // 'github' | 'google'
let cobelGaleriaModoMulti = false;
let cobelGaleriaPathSelecionado = '';
let cobelGaleriaPathsSelecionados = [];
let cobelGoogleFotosCache = [];
let cobelGoogleFotosCarregado = false;
let cobelGoogleFotosCarregando = false;

async function cobelCarregarGoogleFotosAdmin(forcar = false) {
    if (cobelGoogleFotosCarregando) return;
    if (cobelGoogleFotosCarregado && !forcar && cobelGoogleFotosCache.length > 0) return;

    cobelGoogleFotosCarregando = true;
    try {
        let urls = [];
        if (!forcar && typeof fotosGaleriaLista !== 'undefined' && Array.isArray(fotosGaleriaLista) && fotosGaleriaLista.length > 0) {
            urls = [...fotosGaleriaLista];
        } else {
            const { owner, repo, branch } = cobelObterCredenciaisGithubAdmin();
            const ts = Date.now();
            const promLocal = fetch(`./fotos_galeria.json?v=${ts}`, { cache: 'no-store' })
                .then(r => r.ok ? r.json() : null)
                .catch(() => null);
            const promRaw = fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/fotos_galeria.json?v=${ts}`, { cache: 'no-store' })
                .then(r => r.ok ? r.json() : null)
                .catch(() => null);
            const [localData, rawData] = await Promise.all([promLocal, promRaw]);
            const candidatos = [localData, rawData].filter(d => d && Array.isArray(d.fotos) && d.fotos.length > 0);
            if (candidatos.length > 0) {
                candidatos.sort((a, b) => parsearDataHoraAtualizacaoBR(b.ultima_atualizacao) - parsearDataHoraAtualizacaoBR(a.ultima_atualizacao));
                urls = candidatos[0].fotos;
                if (Array.isArray(candidatos[0].videos)) {
                    registrarVideosGoogleFotos(candidatos[0].videos);
                }
            }
        }

        cobelGoogleFotosCache = urls
            .filter(u => typeof u === 'string' && u.trim())
            .map((u, idx) => {
                const isVidGoogle = ehVideoUrl(u);
                return {
                    name: `${isVidGoogle ? 'Google Vídeo' : 'Google Fotos'} #${String(idx + 1).padStart(2, '0')}`,
                    path: u.trim(),
                    localUrl: u.trim(),
                    rawUrl: u.trim(),
                    isVideo: isVidGoogle,
                    isGoogle: true
                };
            });
        cobelGoogleFotosCarregado = true;
    } catch (err) {
        console.warn('Não foi possível carregar fotos do Google Fotos COBEL:', err);
    } finally {
        cobelGoogleFotosCarregando = false;
        if (document.getElementById('cobel-modal-midias')?.classList.contains('aberto') && cobelGaleriaFonteAtiva === 'google') {
            cobelRenderizarGradeMidias();
        }
    }
}

function cobelAtualizarRodapeGaleria() {
    const infoEl = document.getElementById('cobel-galeria-selecionado-info');
    const okBtn = document.getElementById('cobel-galeria-btn-ok');
    if (cobelGaleriaModoMulti) {
        const qtd = cobelGaleriaPathsSelecionados.length;
        if (infoEl) {
            infoEl.textContent = qtd > 0
                ? `${qtd} mídia(s) selecionada(s) (fotos/vídeos do GitHub e Google Fotos)`
                : 'Clique nas fotos ou vídeos acima para selecionar várias mídias';
        }
        if (okBtn) {
            okBtn.disabled = qtd === 0;
            okBtn.textContent = qtd > 0 ? `✅ Confirmar (${qtd})` : '✅ Confirmar';
        }
    } else {
        if (infoEl) {
            infoEl.textContent = cobelGaleriaPathSelecionado
                ? `Arquivo selecionado: ${cobelGaleriaPathSelecionado.startsWith('http') ? 'Foto do Google Fotos COBEL' : cobelGaleriaPathSelecionado}`
                : 'Clique em uma miniatura acima para selecionar';
        }
        if (okBtn) {
            okBtn.disabled = !cobelGaleriaPathSelecionado;
            okBtn.textContent = '✅ OK';
        }
    }
}

function cobelAtualizarBotoesGaleriaUI() {
    const tituloEl = document.getElementById('cobel-galeria-modal-titulo');
    const subEl = document.getElementById('cobel-galeria-modal-sub');
    const multiAcoesEl = document.getElementById('cobel-galeria-multi-acoes');
    const btnVideo = document.querySelector('#cobel-modal-midias .cobel-galeria-filtro-btn[data-tipo="video"]');
    const btnTodos = document.querySelector('#cobel-modal-midias .cobel-galeria-filtro-btn[data-tipo="todos"]');
    const buscaEl = document.getElementById('cobel-galeria-busca');

    if (tituloEl) {
        tituloEl.textContent = cobelGaleriaModoMulti
            ? '🎞️ Selecionar Fotos e Vídeos para o Multifotos'
            : '📂 Galeria de Mídias (GitHub / Google Fotos)';
    }
    if (subEl) {
        subEl.textContent = cobelGaleriaModoMulti
            ? 'Clique nas miniaturas para marcar ou desmarcar fotos e vídeos. Alterne entre GitHub e Google Fotos à vontade.'
            : 'Clique em uma miniatura para selecionar e depois clique em OK (ou dê duplo clique)';
    }
    if (multiAcoesEl) {
        multiAcoesEl.style.display = cobelGaleriaModoMulti ? 'flex' : 'none';
    }
    document.querySelectorAll('#cobel-modal-midias .cobel-galeria-fonte-btn[data-fonte]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.fonte === cobelGaleriaFonteAtiva);
    });

    if (btnVideo) btnVideo.style.display = '';
    if (btnTodos) btnTodos.style.display = '';
    document.querySelectorAll('#cobel-modal-midias .cobel-galeria-filtro-btn[data-tipo]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tipo === cobelGaleriaFiltroTipo);
    });
    if (buscaEl) {
        buscaEl.placeholder = cobelGaleriaFonteAtiva === 'google'
            ? '🔍 Filtrar por número (ex: 05)...'
            : '🔍 Filtrar pelo nome do arquivo...';
    }
}

async function cobelAbrirGaleriaMidias(slideIndex, fonteInicial = null) {
    cobelGaleriaSlideIndexAlvo = slideIndex;
    cobelGaleriaModoMulti = false;
    cobelGaleriaFiltroTipo = 'todos';
    const listaAtual = cobelObterListaCarrosselAdmin();
    const urlAtual = (listaAtual[slideIndex] && listaAtual[slideIndex].url) ? listaAtual[slideIndex].url.trim() : '';
    if (fonteInicial === 'google' || fonteInicial === 'github') {
        cobelGaleriaFonteAtiva = fonteInicial;
    } else {
        cobelGaleriaFonteAtiva = /^https?:\/\/lh\d*\.googleusercontent\.com/i.test(urlAtual) ? 'google' : 'github';
    }
    cobelGaleriaPathSelecionado = urlAtual;
    cobelGaleriaPathsSelecionados = [];

    const modal = document.getElementById('cobel-modal-midias');
    const buscaEl = document.getElementById('cobel-galeria-busca');
    if (buscaEl) buscaEl.value = '';
    cobelAtualizarBotoesGaleriaUI();
    cobelAtualizarRodapeGaleria();
    if (modal) modal.classList.add('aberto');

    if (cobelGaleriaFonteAtiva === 'google') {
        if (!cobelGoogleFotosCarregado) {
            const gridEl = document.getElementById('cobel-galeria-midias-grid');
            if (gridEl) gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Carregando fotos do Google Fotos da COBEL...</div>`;
            await cobelCarregarGoogleFotosAdmin(false);
        }
    } else if (!cobelMidiasGithubCarregado) {
        const gridEl = document.getElementById('cobel-galeria-midias-grid');
        if (gridEl) gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Carregando miniaturas da pasta imagens/ no GitHub...</div>`;
        await cobelCarregarMidiasGithub(true);
    }
    cobelRenderizarGradeMidias();
    if (buscaEl) buscaEl.focus();
}

async function cobelAbrirGaleriaMultifotos(slideIndex) {
    cobelLerListasDaMemoriaHTML();
    cobelGaleriaSlideIndexAlvo = slideIndex;
    cobelGaleriaModoMulti = true;
    cobelGaleriaFiltroTipo = 'todos';
    cobelGaleriaFonteAtiva = 'github';

    const listaAtual = cobelObterListaCarrosselAdmin();
    const item = listaAtual[slideIndex];
    const fotosAtuais = (item && Array.isArray(item.fotos))
        ? item.fotos.map(u => String(u || '').trim()).filter(Boolean)
        : [];
    cobelGaleriaPathsSelecionados = [...fotosAtuais];
    cobelGaleriaPathSelecionado = '';

    const modal = document.getElementById('cobel-modal-midias');
    const buscaEl = document.getElementById('cobel-galeria-busca');
    if (buscaEl) buscaEl.value = '';
    cobelAtualizarBotoesGaleriaUI();
    cobelAtualizarRodapeGaleria();
    if (modal) modal.classList.add('aberto');

    const gridEl = document.getElementById('cobel-galeria-midias-grid');
    if (!cobelMidiasGithubCarregado && gridEl) {
        gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Carregando miniaturas da pasta imagens/ no GitHub...</div>`;
    }
    await Promise.all([
        !cobelMidiasGithubCarregado ? cobelCarregarMidiasGithub(true) : Promise.resolve(),
        !cobelGoogleFotosCarregado ? cobelCarregarGoogleFotosAdmin(false) : Promise.resolve()
    ]);
    cobelRenderizarGradeMidias();
    if (buscaEl) buscaEl.focus();
}

async function cobelMudarFonteGaleria(fonte) {
    cobelGaleriaFonteAtiva = fonte === 'google' ? 'google' : 'github';
    if (cobelGaleriaFonteAtiva === 'github') {
        cobelGaleriaFiltroTipo = 'todos';
    }
    const buscaEl = document.getElementById('cobel-galeria-busca');
    if (buscaEl) buscaEl.value = '';
    cobelAtualizarBotoesGaleriaUI();

    const gridEl = document.getElementById('cobel-galeria-midias-grid');
    if (cobelGaleriaFonteAtiva === 'google' && !cobelGoogleFotosCarregado) {
        if (gridEl) gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Carregando fotos do Google Fotos da COBEL...</div>`;
        await cobelCarregarGoogleFotosAdmin(false);
    } else if (cobelGaleriaFonteAtiva === 'github' && !cobelMidiasGithubCarregado) {
        if (gridEl) gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Carregando miniaturas da pasta imagens/ no GitHub...</div>`;
        await cobelCarregarMidiasGithub(true);
    }
    cobelRenderizarGradeMidias();
}

async function cobelAtualizarFonteGaleriaAtiva() {
    const gridEl = document.getElementById('cobel-galeria-midias-grid');
    if (cobelGaleriaFonteAtiva === 'google') {
        if (gridEl) gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Atualizando lista do Google Fotos da COBEL...</div>`;
        await cobelCarregarGoogleFotosAdmin(true);
        cobelRenderizarGradeMidias();
    } else {
        await cobelCarregarMidiasGithub(true);
    }
}

function cobelFecharGaleriaMidias() {
    const modal = document.getElementById('cobel-modal-midias');
    if (modal) modal.classList.remove('aberto');
    cobelGaleriaSlideIndexAlvo = null;
    cobelGaleriaPathSelecionado = '';
    cobelGaleriaPathsSelecionados = [];
    cobelGaleriaModoMulti = false;
}

function cobelFiltrarTipoGaleria(tipo) {
    cobelGaleriaFiltroTipo = tipo;
    document.querySelectorAll('#cobel-modal-midias .cobel-galeria-filtro-btn[data-tipo]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tipo === tipo);
    });
    cobelRenderizarGradeMidias();
}

function cobelGerarThumbMidiaHTML(m) {
    const primary = m.localUrl || m.path;
    const fallback = (m.rawUrl || '').replace(/'/g, "\\'");
    if (m.isVideo && !m.isGoogle) {
        return `<video src="${primary}#t=0.8" muted playsinline preload="auto" onloadedmetadata="try{if(this.duration&&isFinite(this.duration))this.currentTime=Math.min(0.8,this.duration/3);}catch(e){}" onmouseenter="this.play().catch(()=>{})" onmouseleave="this.pause()" onerror="if(this.dataset.fb!='1'&&'${fallback}'){this.dataset.fb='1';this.src='${fallback}#t=0.8';}"></video><span class="cobel-galeria-tag">🎬 VÍDEO</span>`;
    }
    const tag = m.isGoogle ? (m.isVideo ? '🎬 G.VÍDEO' : '📸 G.FOTOS') : '🖼️ IMG';
    return `<img src="${primary}" alt="${m.name}" loading="lazy" referrerpolicy="no-referrer" onerror="if(this.dataset.fb!='1'&&'${fallback}'){this.dataset.fb='1';this.src='${fallback}';}"><span class="cobel-galeria-tag">${tag}</span>`;
}

function cobelObterItensFiltradosGaleria() {
    const busca = (document.getElementById('cobel-galeria-busca')?.value || '').trim().toLowerCase();
    const origem = cobelGaleriaFonteAtiva === 'google' ? cobelGoogleFotosCache : cobelMidiasGithubCache;
    return origem.filter(m => {
        if (cobelGaleriaFiltroTipo === 'imagem' && m.isVideo) return false;
        if (cobelGaleriaFiltroTipo === 'video' && !m.isVideo) return false;
        if (busca && !m.name.toLowerCase().includes(busca)) return false;
        return true;
    });
}

function cobelRenderizarGradeMidias() {
    const gridEl = document.getElementById('cobel-galeria-midias-grid');
    if (!gridEl) return;

    const listaAtual = cobelObterListaCarrosselAdmin();
    const urlAtual = (!cobelGaleriaModoMulti && cobelGaleriaSlideIndexAlvo !== null && listaAtual[cobelGaleriaSlideIndexAlvo])
        ? (listaAtual[cobelGaleriaSlideIndexAlvo].url || '').trim()
        : '';

    const filtrados = cobelObterItensFiltradosGaleria();

    if (filtrados.length === 0) {
        const msgVazia = cobelGaleriaFonteAtiva === 'google'
            ? 'Nenhuma foto encontrada no álbum do Google Fotos COBEL. Clique em "🔄 Atualizar" para tentar novamente.'
            : 'Nenhum arquivo encontrado para este filtro.';
        gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#64748b;">${msgVazia}</div>`;
        return;
    }

    gridEl.innerHTML = filtrados.map(m => {
        const safePath = m.path.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        const thumbHTML = cobelGerarThumbMidiaHTML(m);

        if (cobelGaleriaModoMulti) {
            const posSel = cobelGaleriaPathsSelecionados.indexOf(m.path);
            const isSel = posSel !== -1;
            const badgeDireita = isSel
                ? `<span class="cobel-galeria-tag-atual" style="background:#0284c7;">✓ ${posSel + 1}</span>`
                : '';
            return `
                <button type="button" class="cobel-galeria-item${isSel ? ' selecionado' : ''}" onclick="cobelMarcarMidiaGaleria('${safePath}')" title="${m.name}">
                    <div class="cobel-galeria-thumb">
                        ${thumbHTML}
                        ${badgeDireita}
                    </div>
                    <div class="cobel-galeria-nome">${m.name}</div>
                </button>
            `;
        }

        const isSel = m.path === cobelGaleriaPathSelecionado;
        const isAtual = m.path === urlAtual;
        const badgeDireita = isSel
            ? '<span class="cobel-galeria-tag-atual" style="background:#0284c7;">✓ Selecionado</span>'
            : (isAtual ? '<span class="cobel-galeria-tag-atual">Atual</span>' : '');

        return `
            <button type="button" class="cobel-galeria-item${isSel ? ' selecionado' : (isAtual ? ' atual' : '')}" onclick="cobelMarcarMidiaGaleria('${safePath}')" ondblclick="cobelMarcarMidiaGaleria('${safePath}'); cobelConfirmarMidiaGaleria();" title="${m.path}">
                <div class="cobel-galeria-thumb">
                    ${thumbHTML}
                    ${badgeDireita}
                </div>
                <div class="cobel-galeria-nome">${m.name}</div>
            </button>
        `;
    }).join('');
}

function cobelMarcarMidiaGaleria(path) {
    if (cobelGaleriaModoMulti) {
        const idx = cobelGaleriaPathsSelecionados.indexOf(path);
        if (idx === -1) {
            cobelGaleriaPathsSelecionados.push(path);
        } else {
            cobelGaleriaPathsSelecionados.splice(idx, 1);
        }
    } else {
        cobelGaleriaPathSelecionado = path;
    }
    cobelAtualizarRodapeGaleria();
    cobelRenderizarGradeMidias();
}

function cobelSelecionarTodasGaleria() {
    if (!cobelGaleriaModoMulti) return;
    const visiveis = cobelObterItensFiltradosGaleria();
    visiveis.forEach(m => {
        if (!cobelGaleriaPathsSelecionados.includes(m.path)) {
            cobelGaleriaPathsSelecionados.push(m.path);
        }
    });
    cobelAtualizarRodapeGaleria();
    cobelRenderizarGradeMidias();
}

function cobelLimparSelecaoGaleria() {
    if (!cobelGaleriaModoMulti) return;
    cobelGaleriaPathsSelecionados = [];
    cobelAtualizarRodapeGaleria();
    cobelRenderizarGradeMidias();
}

function cobelConfirmarMidiaGaleria() {
    if (cobelGaleriaSlideIndexAlvo === null) return;
    const idx = cobelGaleriaSlideIndexAlvo;
    if (cobelGaleriaModoMulti) {
        if (cobelGaleriaPathsSelecionados.length === 0) return;
        const escolhidas = [...cobelGaleriaPathsSelecionados];
        cobelFecharGaleriaMidias();
        const listaAtual = cobelObterListaCarrosselAdmin();
        if (listaAtual[idx]) {
            listaAtual[idx].fotos = escolhidas;
            cobelCarrosselRenderLista();
        }
        return;
    }
    if (!cobelGaleriaPathSelecionado) return;
    const escolhido = cobelGaleriaPathSelecionado;
    cobelFecharGaleriaMidias();
    cobelCarrosselAtualizarUrl(idx, escolhido);
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('cobel-modal-midias')?.classList.contains('aberto')) {
        cobelFecharGaleriaMidias();
    }
});

// ============================================================================
// 🗂️ ABA ORGANIZAR MÍDIAS (UPLOAD, RENOMEAR E EXCLUIR NA PASTA imagens/)
// ============================================================================
let cobelOrgFiltroTipo = 'todos';

function cobelObterCredenciaisGithubAdmin() {
    const owner = (document.getElementById('git-owner')?.value || CONFIG_GLOBAL.github?.owner || 'cobelp53').trim();
    const repo = (document.getElementById('git-repo')?.value || CONFIG_GLOBAL.github?.repo || 'dashboard').trim();
    const branch = (document.getElementById('git-branch')?.value || CONFIG_GLOBAL.github?.branch || 'main').trim();
    const token = (document.getElementById('git-token')?.value || localStorage.getItem('cobel_git_token') || '').trim();
    return { owner, repo, branch, token };
}

function cobelMostrarStatusGlobal(bg, color, border, texto) {
    const statusDiv = document.getElementById('cobel-status-global');
    if (!statusDiv) return;
    if (!texto) {
        statusDiv.style.display = 'none';
        return;
    }
    statusDiv.style.display = 'block';
    statusDiv.style.background = bg;
    statusDiv.style.color = color;
    statusDiv.style.borderLeft = `4px solid ${border}`;
    statusDiv.innerText = texto;
}

function cobelFormatarTamanhoBytes(bytes) {
    if (!bytes || bytes <= 0) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2).replace('.', ',')} MB`;
}

function cobelMidiaEmUsoNosCarrosseis(path) {
    const lista1 = typeof destaques !== 'undefined' && Array.isArray(destaques) ? destaques : [];
    const lista2 = typeof destaques2 !== 'undefined' && Array.isArray(destaques2) ? destaques2 : [];
    const usa = (s) => (s.url || '').trim() === path || (Array.isArray(s.fotos) && s.fotos.some(f => String(f || '').trim() === path));
    const c1 = lista1.some(usa);
    const c2 = lista2.some(usa);
    if (c1 && c2) return 'Carrossel 1 e 2';
    if (c1) return 'Carrossel 1';
    if (c2) return 'Carrossel 2';
    return '';
}

function cobelFiltrarOrgMidias(tipo) {
    cobelOrgFiltroTipo = tipo;
    document.querySelectorAll('.cobel-org-filtro-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tipo === tipo);
    });
    cobelRenderizarOrgMidias();
}

function cobelRenderizarOrgMidias() {
    const gridEl = document.getElementById('cobel-org-midias-grid');
    const statusEl = document.getElementById('cobel-org-midias-status');
    if (!gridEl) return;

    if (!cobelMidiasGithubCarregado && cobelMidiasGithubCarregando) {
        gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#475569; font-weight:600;">⏳ Carregando mídias da pasta imagens/ no GitHub...</div>`;
        return;
    }

    const busca = (document.getElementById('cobel-org-busca')?.value || '').trim().toLowerCase();
    const filtrados = cobelMidiasGithubCache.filter(m => {
        if (cobelOrgFiltroTipo === 'imagem' && m.isVideo) return false;
        if (cobelOrgFiltroTipo === 'video' && !m.isVideo) return false;
        if (busca && !m.name.toLowerCase().includes(busca)) return false;
        return true;
    });

    if (statusEl) {
        statusEl.textContent = `📁 Exibindo ${filtrados.length} de ${cobelMidiasGithubCache.length} arquivo(s) na pasta imagens/ do GitHub.`;
    }

    if (filtrados.length === 0) {
        gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:#64748b;">Nenhum arquivo encontrado.</div>`;
        return;
    }

    gridEl.innerHTML = filtrados.map(m => {
        const uso = cobelMidiaEmUsoNosCarrosseis(m.path);
        const safePath = m.path.replace(/'/g, "\\'");
        const thumbHTML = cobelGerarThumbMidiaHTML(m);
        const usoBadge = uso ? `<span class="cobel-galeria-tag-atual" title="Em uso em: ${uso}">Em uso</span>` : '';
        const tamStr = cobelFormatarTamanhoBytes(m.size);

        return `
            <div class="cobel-org-midia-card">
                <div class="cobel-galeria-thumb">
                    ${thumbHTML}
                    ${usoBadge}
                </div>
                <div class="cobel-org-midia-meta">
                    <div class="cobel-org-midia-nome" title="${m.path}">${m.name}</div>
                    <div class="cobel-org-midia-tam">${tamStr}${uso ? ` • ${uso}` : ''}</div>
                </div>
                <div class="cobel-org-midia-acoes">
                    <button type="button" class="cobel-org-btn-renomear" onclick="cobelOrgRenomearMidia('${safePath}')">✏️ Renomear</button>
                    <button type="button" class="cobel-org-btn-excluir" onclick="cobelOrgExcluirMidia('${safePath}')">🗑️ Excluir</button>
                </div>
            </div>
        `;
    }).join('');
}

async function cobelGitDeleteFile(owner, repo, branch, token, path, sha, message) {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    const res = await fetch(url, {
        method: 'DELETE',
        headers: {
            'Authorization': `token ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/vnd.github.v3+json'
        },
        body: JSON.stringify({ message, sha, branch })
    });
    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Erro ao excluir no GitHub (${res.status}): ${errText}`);
    }
    return await res.json();
}

async function cobelOrgUploadMidias(inputEl) {
    const files = Array.from(inputEl?.files || []);
    if (files.length === 0) return;

    const { owner, repo, branch, token } = cobelObterCredenciaisGithubAdmin();
    if (!token) {
        alert('⚠️ Configure seu Token de Acesso Pessoal (PAT) na aba "🐙 Integração GitHub" antes de enviar mídias.');
        inputEl.value = '';
        return;
    }

    let enviados = 0;
    try {
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
            const path = `imagens/${safeName}`;
            cobelMostrarStatusGlobal('#dbeafe', '#1e40af', '#3b82f6', `⏳ Enviando (${i + 1}/${files.length}): ${safeName}...`);

            const base64Content = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
                reader.onerror = () => reject(new Error(`Falha ao ler ${file.name}`));
                reader.readAsDataURL(file);
            });

            await cobelGitCommitFile(owner, repo, branch, token, path, base64Content, `media: upload de ${safeName} via Organizar Mídias`);
            enviados++;
        }
        cobelMostrarStatusGlobal('#dcfce7', '#166534', '#22c55e', `✅ ${enviados} arquivo(s) enviado(s) com sucesso para imagens/ no GitHub!`);
        await cobelCarregarMidiasGithub(true);
    } catch (err) {
        console.error('Erro no upload em Organizar Mídias:', err);
        alert(`❌ Falha ao enviar mídia: ${err.message}`);
        cobelMostrarStatusGlobal('', '', '', '');
    } finally {
        inputEl.value = '';
    }
}

async function cobelOrgRenomearMidia(oldPath) {
    const { owner, repo, branch, token } = cobelObterCredenciaisGithubAdmin();
    if (!token) {
        alert('⚠️ Configure seu Token de Acesso Pessoal (PAT) na aba "🐙 Integração GitHub" antes de renomear mídias.');
        return;
    }

    const item = cobelMidiasGithubCache.find(m => m.path === oldPath);
    if (!item || !item.sha) {
        alert('⚠️ Atualize a lista de mídias primeiro.');
        return;
    }

    const extMatch = item.name.match(/(\.[^.]+)$/);
    const extOriginal = extMatch ? extMatch[1] : '';
    const novoNomeDigitado = prompt(`Digite o novo nome para o arquivo "${item.name}":`, item.name);
    if (!novoNomeDigitado || !novoNomeDigitado.trim()) return;

    let novoNomeLimpo = novoNomeDigitado.trim().replace(/[^a-zA-Z0-9.\-_]/g, '_');
    if (extOriginal && !/\.[^.]+$/.test(novoNomeLimpo)) {
        novoNomeLimpo += extOriginal;
    }
    const newPath = `imagens/${novoNomeLimpo}`;
    if (newPath === oldPath) return;

    if (cobelMidiasGithubCache.some(m => m.path.toLowerCase() === newPath.toLowerCase())) {
        alert(`⚠️ Já existe um arquivo chamado "${novoNomeLimpo}" na pasta imagens/. Escolha outro nome.`);
        return;
    }

    try {
        cobelMostrarStatusGlobal('#dbeafe', '#1e40af', '#3b82f6', `⏳ Renomeando ${item.name} → ${novoNomeLimpo} no GitHub...`);

        // 1. Baixa o conteúdo em base64 via Git Blobs API (funciona até para arquivos > 1 MB!)
        const blobRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/blobs/${item.sha}`, {
            headers: {
                'Authorization': `token ${token}`,
                'Accept': 'application/vnd.github.v3+json'
            }
        });
        if (!blobRes.ok) throw new Error(`Não foi possível ler o arquivo no GitHub (HTTP ${blobRes.status})`);
        const blobData = await blobRes.json();
        const base64Content = String(blobData.content || '').replace(/\s/g, '');
        if (!base64Content) throw new Error('Conteúdo do arquivo vazio ao ler blob.');

        // 2. Cria o arquivo com o novo nome
        await cobelGitCommitFile(owner, repo, branch, token, newPath, base64Content, `media: renomear ${item.name} para ${novoNomeLimpo}`);

        // 3. Remove o arquivo antigo
        await cobelGitDeleteFile(owner, repo, branch, token, oldPath, item.sha, `media: remover nome antigo ${item.name} apos renomear`);

        // 4. Se estava em uso em algum slide do Carrossel 1 ou 2, atualiza automaticamente e salva config.json
        let atualizouSlides = false;
        [typeof destaques !== 'undefined' ? destaques : [], typeof destaques2 !== 'undefined' ? destaques2 : []].forEach(lista => {
            if (!Array.isArray(lista)) return;
            lista.forEach(s => {
                if ((s.url || '').trim() === oldPath) {
                    s.url = newPath;
                    atualizouSlides = true;
                }
                if (Array.isArray(s.fotos)) {
                    let mudouFoto = false;
                    s.fotos = s.fotos.map(f => {
                        if (String(f || '').trim() === oldPath) {
                            mudouFoto = true;
                            return newPath;
                        }
                        return f;
                    });
                    if (mudouFoto) atualizouSlides = true;
                }
            });
        });

        await cobelCarregarMidiasGithub(true);
        if (atualizouSlides) {
            cobelCarrosselRenderLista();
            await cobelSalvarConfiguracaoCompleta();
            cobelMostrarStatusGlobal('#dcfce7', '#166534', '#22c55e', `✅ Renomeado para "${novoNomeLimpo}" e slides atualizados automaticamente!`);
        } else {
            cobelMostrarStatusGlobal('#dcfce7', '#166534', '#22c55e', `✅ Arquivo renomeado para "${novoNomeLimpo}" com sucesso!`);
        }
    } catch (err) {
        console.error('Erro ao renomear mídia:', err);
        alert(`❌ Erro ao renomear mídia: ${err.message}`);
        cobelMostrarStatusGlobal('', '', '', '');
    }
}

async function cobelOrgExcluirMidia(path) {
    const { owner, repo, branch, token } = cobelObterCredenciaisGithubAdmin();
    if (!token) {
        alert('⚠️ Configure seu Token de Acesso Pessoal (PAT) na aba "🐙 Integração GitHub" antes de excluir mídias.');
        return;
    }

    const item = cobelMidiasGithubCache.find(m => m.path === path);
    if (!item || !item.sha) {
        alert('⚠️ Atualize a lista de mídias primeiro.');
        return;
    }

    const uso = cobelMidiaEmUsoNosCarrosseis(path);
    const avisoUso = uso ? `\n\n⚠️ ATENÇÃO: Este arquivo está atualmente em uso no ${uso}!` : '';
    if (!confirm(`Deseja excluir permanentemente "${item.name}" da pasta imagens/ no GitHub?${avisoUso}`)) {
        return;
    }

    try {
        cobelMostrarStatusGlobal('#fef2f2', '#991b1b', '#ef4444', `⏳ Excluindo ${item.name} do GitHub...`);
        await cobelGitDeleteFile(owner, repo, branch, token, path, item.sha, `media: excluir ${item.name} via Organizar Mídias`);
        await cobelCarregarMidiasGithub(true);
        cobelMostrarStatusGlobal('#dcfce7', '#166534', '#22c55e', `✅ Arquivo "${item.name}" excluído do GitHub!`);
    } catch (err) {
        console.error('Erro ao excluir mídia:', err);
        alert(`❌ Erro ao excluir mídia: ${err.message}`);
        cobelMostrarStatusGlobal('', '', '', '');
    }
}

/**
 * Preenche todos os campos do formulário administrativo com a configuração ativa
 */
function cobelPopulaFormularios() {
    // 1. Configurações Gerais
    const selTemaEvento = document.getElementById('cfg-temaEvento');
    const selIntensidadeTema = document.getElementById('cfg-intensidadeTema');
    if (selTemaEvento) selTemaEvento.value = obterTemaEventoPadraoDashboard();
    if (selIntensidadeTema) selIntensidadeTema.value = CONFIG_GLOBAL.intensidadeTema || 'media';
    cobelAgendaTemasRender();
    cobelAtualizarStatusTemaAtivoAdmin();
    const { inicio: filaInicio, maxLimite: filaMax } = cobelObterLimitesSensorLocal();
    const inpSensorInicio = document.getElementById('admin-sensor-inicio');
    const inpSensorMax = document.getElementById('admin-sensor-max');
    if (inpSensorInicio) inpSensorInicio.value = String(filaInicio);
    if (inpSensorMax) inpSensorMax.value = String(filaMax);
    cobelAtualizarPreviewRegraSensor();
    document.getElementById('cfg-cabecalhoTitulo').value = CONFIG_GLOBAL.textos.cabecalhoTitulo || "";
    document.getElementById('cfg-cabecalhoSubtitulo').value = CONFIG_GLOBAL.textos.cabecalhoSubtitulo || "";
    document.getElementById('cfg-tituloProgramacao').value = CONFIG_GLOBAL.textos.tituloProgramacao || "";
    document.getElementById('cfg-rodapeTicker').value = CONFIG_GLOBAL.textos.rodapeTicker || "";
    document.getElementById('cfg-urlInteracaoForm').value = CONFIG_GLOBAL.votacao.urlInteracaoForm || "";
    document.getElementById('cfg-urlBoasVindas').value = CONFIG_GLOBAL.votacao.urlBoasVindas || "";
    document.getElementById('cfg-sheetId').value = CONFIG_GLOBAL.votacao.sheetId || "";
    document.getElementById('cfg-sheetName').value = CONFIG_GLOBAL.votacao.sheetName || "";
    document.getElementById('cfg-urlAppsScript').value = CONFIG_GLOBAL.votacao.urlAppsScript || "";
    document.getElementById('cfg-tituloVotacaoPC').value = CONFIG_GLOBAL.textos.tituloVotacaoPC || "";
    document.getElementById('cfg-tituloVotacaoMobile').value = CONFIG_GLOBAL.textos.tituloVotacaoMobile || "";
    document.getElementById('cfg-subtituloVotacao').value = CONFIG_GLOBAL.textos.subtituloVotacao || "";
    document.getElementById('cfg-textoVotacaoPCInstrucao').value = CONFIG_GLOBAL.textos.textoVotacaoPCInstrucao || "";
    document.getElementById('cfg-rotuloVotacaoFilme').value = CONFIG_GLOBAL.textos.rotuloVotacaoFilme || "";
    const elTitD2 = document.getElementById('cfg-tituloDestaques2');
    if (elTitD2) elTitD2.value = CONFIG_GLOBAL.textos.tituloDestaques2 || "🌟 DESTAQUES EXTRAS";
    const elGalTit = document.getElementById('cfg-galeriaTitulo');
    if (elGalTit) elGalTit.value = CONFIG_GLOBAL.galeria?.titulo || "📸 MOMENTOS P-53";
    const elGalAlb = document.getElementById('cfg-galeriaAlbum');
    if (elGalAlb) elGalAlb.value = CONFIG_GLOBAL.galeria?.albumGoogleFotos || "";
    cobelAlbunsGoogleRender();
    const elGalPas = document.getElementById('cfg-galeriaPasta');
    if (elGalPas) elGalPas.value = CONFIG_GLOBAL.galeria?.pastaLocal || "imagens/galeria";
    const elGalVel = document.getElementById('cfg-galeriaSegundosPorFoto');
    if (elGalVel) elGalVel.value = CONFIG_GLOBAL.galeria?.segundosPorFoto || 12;
    document.getElementById('cfg-intervaloCarrosselPadraoMs').value = CONFIG_GLOBAL.sistemas.intervaloCarrosselPadraoMs || 10000;
    document.getElementById('cfg-senhaAdmin').value = CONFIG_GLOBAL.seguranca.senhaAdmin || "";

    // 2. Credenciais GitHub (Carrega do localStorage ou cai de volta na config global do config.json)
    document.getElementById('git-owner').value = localStorage.getItem('cobel_git_owner') || CONFIG_GLOBAL.github?.owner || "";
    document.getElementById('git-repo').value = localStorage.getItem('cobel_git_repo') || CONFIG_GLOBAL.github?.repo || "";
    document.getElementById('git-branch').value = localStorage.getItem('cobel_git_branch') || CONFIG_GLOBAL.github?.branch || "main";
    document.getElementById('git-token').value = localStorage.getItem('cobel_git_token') || "";

    // 3. Renderiza Listas Dinâmicas
    cobelRefeitorioRenderLista();
    cobelSemanaRenderLista();
    cobelCarrosselRenderLista();
}

/**
 * Renderiza a lista de horários do Refeitório na administração
 */
function cobelRefeitorioRenderLista() {
    const tbody = document.getElementById('refeitorio-lista-rows');
    if (!tbody) return;
    tbody.innerHTML = programacaoDia.map((item, index) => `
        <tr>
            <td>
                <input type="text" class="refeitorio-hora-input" value="${item.hora}" style="text-align: center;" placeholder="hh:mm">
            </td>
            <td>
                <input type="text" class="refeitorio-atividade-input" value="${item.atividade}" style="width: 100%;" placeholder="Atividade">
            </td>
            <td style="text-align:center;">
                <button class="cobel-btn-excluir" onclick="cobelRefeitorioExcluir(${index})">❌</button>
            </td>
        </tr>
    `).join('');
}

function cobelRefeitorioAdicionar() {
    cobelLerListasDaMemoriaHTML();
    programacaoDia.push({ hora: "00:00", atividade: "Nova Refeição" });
    cobelRefeitorioRenderLista();
}

function cobelRefeitorioExcluir(index) {
    cobelLerListasDaMemoriaHTML();
    programacaoDia.splice(index, 1);
    cobelRefeitorioRenderLista();
}

/**
 * Renderiza a lista de eventos semanais na administração
 */
function cobelSemanaRenderLista() {
    const tbody = document.getElementById('semana-lista-rows');
    if (!tbody) return;
    tbody.innerHTML = programacaoSemana.map((item, index) => `
        <tr>
            <td>
                <input type="text" class="semana-dia-input" value="${item.dia}" style="text-align: center;" placeholder="Ex: Seg">
            </td>
            <td>
                <input type="text" class="semana-evento-input" value="${item.evento}" style="width: 100%;" placeholder="Evento">
            </td>
            <td style="text-align:center;">
                <button class="cobel-btn-excluir" onclick="cobelSemanaExcluir(${index})">❌</button>
            </td>
        </tr>
    `).join('');
}

function cobelSemanaAdicionar() {
    cobelLerListasDaMemoriaHTML();
    programacaoSemana.push({ dia: "Seg", evento: "Nova atividade semanal" });
    cobelSemanaRenderLista();
}

function cobelSemanaExcluir(index) {
    cobelLerListasDaMemoriaHTML();
    programacaoSemana.splice(index, 1);
    cobelSemanaRenderLista();
}

let cobelCarrosselAdminAtivo = 1;

function cobelObterListaCarrosselAdmin() {
    return cobelCarrosselAdminAtivo === 2 ? destaques2 : destaques;
}

function cobelDefinirListaCarrosselAdmin(novaLista) {
    if (cobelCarrosselAdminAtivo === 2) {
        destaques2 = novaLista;
    } else {
        destaques = novaLista;
    }
}

function cobelSelecionarCarrosselAdmin(num) {
    cobelLerListasDaMemoriaHTML();
    cobelCarrosselAdminAtivo = num === 2 ? 2 : 1;
    const b1 = document.getElementById('btn-sel-carrossel-1');
    const b2 = document.getElementById('btn-sel-carrossel-2');
    if (b1) b1.classList.toggle('active', cobelCarrosselAdminAtivo === 1);
    if (b2) b2.classList.toggle('active', cobelCarrosselAdminAtivo === 2);
    cobelCarrosselRenderLista();
}

/**
 * Renderiza os cards dos slides do Carrossel na administração (Carrossel 1 ou 2)
 */
function cobelCarrosselRenderLista() {
    const listDiv = document.getElementById('carrossel-lista-cards');
    if (!listDiv) return;
    const listaAtual = cobelObterListaCarrosselAdmin();
    listDiv.innerHTML = listaAtual.map((item, index) => {
        const isMultifotos = item.tipo === "multifotos";
        const isVoos = item.tipo === "voos";
        const isBrasileirao = item.tipo === "brasileirao";
        const isCopa = item.tipo === "copa";
        const isIframe = item.tipo === "iframe" || item.tipo === "url";
        const isText = (item.texto || item.titulo) && !isMultifotos && !isCopa && !isBrasileirao && !isVoos && !isIframe;
        const isMedia = !isMultifotos && !isCopa && !isBrasileirao && !isVoos && !isIframe && !isText;

        const isVideo = isMedia && item.url && /\.(mp4|webm|ogg|mov)$/i.test(item.url);
        const isImage = isMedia && item.url && !isVideo;

        let previewHTML = '';
        if (isMultifotos) {
            const fotosMf = Array.isArray(item.fotos) ? item.fotos.filter(Boolean) : [];
            if (fotosMf.length > 0) {
                const miniaturas = fotosMf.slice(0, 4).map(u => {
                    if (ehVideoUrl(u)) {
                        return `<video src="${u}#t=0.8" muted playsinline preload="metadata"></video>`;
                    }
                    return `<img src="${u}" alt="Mídia" referrerpolicy="no-referrer">`;
                }).join('');
                previewHTML = `
                    <div class="cobel-mf-preview-grid">
                        ${miniaturas}
                        <span class="cobel-mf-preview-badge">🎞️ ${fotosMf.length}</span>
                    </div>
                `;
            } else {
                previewHTML = `<span class="cobel-carrossel-card-preview-text">🎞️</span>`;
            }
        } else if (isImage) {
            previewHTML = `<img src="${item.url}" alt="Preview" referrerpolicy="no-referrer">`;
        } else if (isVideo) {
            previewHTML = `<video src="${item.url}#t=0.8" muted playsinline preload="auto" onloadedmetadata="try{if(this.duration&&isFinite(this.duration))this.currentTime=Math.min(0.8,this.duration/3);}catch(e){}"></video>`;
        } else if (isIframe) {
            previewHTML = `<span class="cobel-carrossel-card-preview-text">🌐</span>`;
        } else if (isVoos) {
            previewHTML = `<span class="cobel-carrossel-card-preview-text">🚁</span>`;
        } else if (isBrasileirao) {
            previewHTML = `<span class="cobel-carrossel-card-preview-text">⚽</span>`;
        } else if (isCopa) {
            previewHTML = `<span class="cobel-carrossel-card-preview-text">🏆</span>`;
        } else {
            previewHTML = `<span class="cobel-carrossel-card-preview-text">📝</span>`;
        }

        let selectTipoHTML = `
            <div class="cobel-form-grupo" style="margin-bottom:8px;">
                <label style="font-size:0.8rem; font-weight: bold; color: var(--texto-claro);">Tipo de Slide:</label>
                <select onchange="cobelCarrosselMudarTipo(${index}, this.value)" style="width: 100%; padding: 4px; border-radius: 4px; border: 1px solid #cbd5e1; font-family: inherit; font-size: 0.85rem; background: white; cursor: pointer;">
                    <option value="media" ${isMedia ? 'selected' : ''}>🖼️ Imagem / Vídeo</option>
                    <option value="multifotos" ${isMultifotos ? 'selected' : ''}>🎞️ Multifotos / Vídeos (Slideshow)</option>
                    <option value="texto" ${isText ? 'selected' : ''}>📝 Card de Texto</option>
                    <option value="iframe" ${isIframe ? 'selected' : ''}>🌐 URL (Iframe)</option>
                    <option value="voos" ${isVoos ? 'selected' : ''}>🚁 Informativo de Voos P-53 (SITAER)</option>
                    <option value="brasileirao" ${isBrasileirao ? 'selected' : ''}>⚽ Brasileirão Série A (Automático)</option>
                    <option value="copa" ${isCopa ? 'selected' : ''}>🏆 Copa do Mundo 2026 (Automático)</option>
                </select>
            </div>
        `;

        let fieldsHTML = '';
        if (isMultifotos) {
            const fotosMf = Array.isArray(item.fotos) ? item.fotos.filter(Boolean) : [];
            const segundosFoto = Math.max(1, Number(((parseInt(item.intervaloFotoMs, 10) || 4000) / 1000).toFixed(1)));
            const efeitoAtual = item.efeitoTransicao || 'kenburns';
            const legendaEsc = String(item.legenda || '').replace(/"/g, '&quot;');

            const thumbsHTML = fotosMf.length > 0
                ? `<div class="cobel-mf-lista-thumbs">
                    ${fotosMf.map((fotoUrl, fIdx) => {
                        const isGoogle = /^https?:\/\/lh\d*\.googleusercontent\.com/i.test(fotoUrl);
                        const isVid = ehVideoUrl(fotoUrl);
                        const origemTag = isVid ? '🎬 Vídeo' : (isGoogle ? 'G.Fotos' : 'Git');
                        const midiaTag = isVid
                            ? `<video src="${fotoUrl}#t=0.8" muted playsinline preload="metadata" onmouseenter="this.play().catch(()=>{})" onmouseleave="this.pause()"></video>`
                            : `<img src="${fotoUrl}" alt="Mídia ${fIdx + 1}" loading="lazy" referrerpolicy="no-referrer">`;
                        return `
                            <div class="cobel-mf-thumb-item" title="${isGoogle ? 'Google Fotos COBEL' : fotoUrl}">
                                ${midiaTag}
                                <span class="cobel-mf-thumb-origem ${isVid ? 'video' : (isGoogle ? 'google' : 'git')}">${origemTag}</span>
                                <div class="cobel-mf-thumb-acoes">
                                    <button type="button" onclick="cobelMultifotosMoverFoto(${index}, ${fIdx}, -1)" title="Mover para esquerda" ${fIdx === 0 ? 'disabled' : ''}>◀</button>
                                    <button type="button" onclick="cobelMultifotosMoverFoto(${index}, ${fIdx}, 1)" title="Mover para direita" ${fIdx === fotosMf.length - 1 ? 'disabled' : ''}>▶</button>
                                    <button type="button" class="remover" onclick="cobelMultifotosRemoverFoto(${index}, ${fIdx})" title="Remover mídia">✕</button>
                                </div>
                            </div>
                        `;
                    }).join('')}
                   </div>`
                : `<div class="cobel-mf-vazio-aviso">Nenhuma mídia selecionada ainda. Clique no botão acima para escolher fotos/vídeos do GitHub ou fotos do Google Fotos da COBEL.</div>`;

            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem; font-weight:bold; color: var(--petro-azul);">🎞️ Fotos e Vídeos selecionados (${fotosMf.length}):</label>
                    <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                        <button type="button" onclick="cobelAbrirGaleriaMultifotos(${index})" style="padding:6px 12px; border-radius:6px; border:1px solid #004b87; background:#004b87; color:#ffffff; font-weight:700; cursor:pointer; font-size:0.82rem;">🖼️ Selecionar Fotos/Vídeos (GitHub / Google Fotos)</button>
                    </div>
                    ${thumbsHTML}
                </div>
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem;">Legenda do Banner:</label>
                    <input type="text" class="carrossel-item-legenda" value="${legendaEsc}" placeholder="Legenda exibida abaixo das mídias">
                </div>
                <div class="cobel-form-grid-2" style="margin-bottom:8px;">
                    <div class="cobel-form-grupo" style="margin-bottom:0;">
                        <label style="font-size:0.8rem;">⏱️ Troca de foto (seg. — vídeos usam duração própria):</label>
                        <input type="number" class="carrossel-item-intervalo-foto" min="1.5" max="60" step="0.5" value="${segundosFoto}" placeholder="4">
                    </div>
                    <div class="cobel-form-grupo" style="margin-bottom:0;">
                        <label style="font-size:0.8rem;">✨ Efeito de transição:</label>
                        <select class="carrossel-item-efeito-transicao" style="width:100%; padding:6px; border-radius:6px; border:1px solid #cbd5e1; background:#fff; font-family:inherit; font-size:0.85rem;">
                            <option value="kenburns" ${efeitoAtual === 'kenburns' ? 'selected' : ''}>✨ Crossfade + Zoom suave (Ken Burns)</option>
                            <option value="fade" ${efeitoAtual === 'fade' ? 'selected' : ''}>🌫️ Crossfade suave</option>
                            <option value="slide" ${efeitoAtual === 'slide' ? 'selected' : ''}>➡️ Deslizar lateral</option>
                            <option value="zoom" ${efeitoAtual === 'zoom' ? 'selected' : ''}>🔍 Zoom dinâmico</option>
                            <option value="aleatorio" ${efeitoAtual === 'aleatorio' ? 'selected' : ''}>🎲 Variado (alterna efeitos)</option>
                        </select>
                    </div>
                </div>
            `;
        } else if (isText) {
            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem;">Título do Slide:</label>
                    <input type="text" class="carrossel-item-titulo" value="${item.titulo || ''}" placeholder="Título">
                </div>
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem;">Texto do Slide (aceita tags HTML):</label>
                    <textarea class="carrossel-item-texto" rows="2" style="font-family:inherit;" placeholder="Texto">${item.texto || ''}</textarea>
                </div>
            `;
        } else if (isIframe) {
            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem;">URL da página web (ex: https://previsao.open-meteo.com):</label>
                    <input type="text" class="carrossel-item-url" value="${item.url || ''}" placeholder="https://...">
                </div>
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem;">Legenda:</label>
                    <input type="text" class="carrossel-item-legenda" value="${item.legenda || ''}" placeholder="Legenda do frame">
                </div>
            `;
        } else if (isVoos) {
            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px; background: #eff6ff; border: 1px solid #bfdbfe; padding: 10px; border-radius: 6px; flex-direction: column; align-items: flex-start; gap: 4px;">
                    <p style="margin: 0; color: #1e40af; font-size: 0.85rem; font-weight: bold;">🚁 Informativo de Voos P-53 (SITAER)</p>
                    <p style="margin: 0; color: #1d4ed8; font-size: 0.8rem; line-height: 1.3;">Consulta automaticamente os voos do dia para a unidade P-53 (código 6228) no SITAER da Petrobras, exibindo número do voo, aeronave, status, horários previstos/reais e observações.</p>
                </div>
            `;
        } else if (isBrasileirao) {
            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px; border-radius: 6px; flex-direction: column; align-items: flex-start; gap: 4px;">
                    <p style="margin: 0; color: #166534; font-size: 0.85rem; font-weight: bold;">⚽ Painel do Brasileirão Série A</p>
                    <p style="margin: 0; color: #15803d; font-size: 0.8rem; line-height: 1.3;">Exibe automaticamente os jogos da rodada (ao vivo, últimos placares, próximas partidas) e a tabela de classificação (G-4, Z-4, pontos e saldo). Não requer preenchimento manual!</p>
                </div>
            `;
        } else if (isCopa) {
            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px; border-radius: 6px; flex-direction: column; align-items: flex-start; gap: 4px;">
                    <p style="margin: 0; color: #166534; font-size: 0.85rem; font-weight: bold;">🏆 Painel da Copa do Mundo FIFA 2026</p>
                    <p style="margin: 0; color: #15803d; font-size: 0.8rem; line-height: 1.3;">Este slide atualiza automaticamente com os resultados reais e a agenda de jogos a partir da API pública do torneio. Não é necessário preencher placares manualmente!</p>
                </div>
            `;
        } else {
            const urlAtual = (item.url || '').trim();
            const opcoesMidiaHTML = cobelMidiasGithubCache.length > 0
                ? `<option value="">-- Escolha um arquivo da pasta imagens/ --</option>` +
                  cobelMidiasGithubCache.map(m => {
                      const icone = m.isVideo ? '🎬' : '🖼️';
                      const sel = m.path === urlAtual ? 'selected' : '';
                      return `<option value="${m.path}" ${sel}>${icone} ${m.name}</option>`;
                  }).join('')
                : `<option value="">⏳ Carregando lista do GitHub (clique em 🔄 se demorar)...</option>`;

            fieldsHTML = `
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem; font-weight:bold; color: var(--petro-azul);">📂 Selecionar mídia (GitHub ou Google Fotos):</label>
                    <div style="display:flex; gap:6px; width:100%; align-items:center; flex-wrap:wrap;">
                        <button type="button" onclick="cobelAbrirGaleriaMidias(${index}, 'github')" style="padding:6px 11px; border-radius:6px; border:1px solid #004b87; background:#004b87; color:#ffffff; font-weight:700; cursor:pointer; font-size:0.82rem; flex-shrink:0;">🖼️ GitHub (imagens/)</button>
                        <button type="button" onclick="cobelAbrirGaleriaMidias(${index}, 'google')" style="padding:6px 11px; border-radius:6px; border:1px solid #0284c7; background:#0284c7; color:#ffffff; font-weight:700; cursor:pointer; font-size:0.82rem; flex-shrink:0;">📸 Google Fotos</button>
                        <select onchange="if(this.value) cobelCarrosselAtualizarUrl(${index}, this.value)" style="flex:1; min-width:160px; padding:6px 8px; border-radius:6px; border:1px solid #93c5fd; background:#f8fafc; font-family:inherit; font-size:0.85rem; cursor:pointer;">
                            ${opcoesMidiaHTML}
                        </select>
                        <button type="button" onclick="cobelCarregarMidiasGithub(true)" title="Atualizar lista de mídias do GitHub" style="padding:5px 9px; border-radius:6px; border:1px solid #cbd5e1; background:#ffffff; cursor:pointer; font-size:0.85rem; flex-shrink:0;">🔄</button>
                    </div>
                </div>
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.78rem; color: var(--texto-claro);">Caminho/URL da mídia (preenchido acima ou cole URL externa):</label>
                    <input type="text" class="carrossel-item-url" value="${item.url || ''}" placeholder="ex: imagens/foto.jpg" onchange="cobelCarrosselAtualizarUrl(${index}, this.value)">
                </div>
                <div class="cobel-form-grupo" style="margin-bottom:8px;">
                    <label style="font-size:0.8rem;">Legenda:</label>
                    <input type="text" class="carrossel-item-legenda" value="${item.legenda || ''}" placeholder="Legenda da mídia">
                </div>
            `;
        }

        fieldsHTML = selectTipoHTML + fieldsHTML;

        // Tempo individual + Visível
        fieldsHTML += `
            <div class="cobel-form-grid-2">
                <div class="cobel-form-grupo" style="margin-bottom:0;">
                    <label style="font-size:0.8rem;">Duração Individual (ms - opcional):</label>
                    <input type="number" class="carrossel-item-tempo" value="${item.tempo || ''}" placeholder="${isMultifotos ? 'Automático (todas as fotos)' : 'Padrão: 10000'}">
                </div>
                <div class="cobel-form-grupo" style="margin-bottom:0; flex-direction: row; align-items: center; justify-content: space-between; gap: 8px;">
                    <div style="display: flex; align-items: center; gap: 6px;">
                        <input type="checkbox" class="carrossel-item-visivel" ${item.visivel !== false ? 'checked' : ''} style="width: auto; cursor: pointer;">
                        <label style="font-size:0.85rem; font-weight: bold; color: var(--texto); cursor: pointer; margin: 0;">Visível no Painel</label>
                    </div>
                    <span style="font-size: 0.85rem; font-weight: bold; color: var(--petro-azul);">Tipo: ${isMultifotos ? "Multifotos" : isText ? "Texto" : isVoos ? "Voos P-53" : isBrasileirao ? "Brasileirão" : isCopa ? "Copa 2026" : isIframe ? "Iframe" : isVideo ? "Vídeo" : "Imagem"}</span>
                </div>
            </div>
        `;

        const dataInicioVal = item.dataInicio ? item.dataInicio.replace(" ", "T") : "";
        const dataFimVal = item.dataFim ? item.dataFim.replace(" ", "T") : "";
        const horaInicioVal = item.horaInicio || "";
        const horaFimVal = item.horaFim || "";
        
        const diasSemanaNomes = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
        const diasSemanaHTML = diasSemanaNomes.map(dia => {
            const checked = item.diasSemana && (Array.isArray(item.diasSemana) ? item.diasSemana.includes(dia) : item.diasSemana === dia) ? 'checked' : '';
            return `
                <label style="font-size:0.75rem; font-weight:normal; display:inline-flex; align-items:center; gap:2px; margin-right:6px; cursor:pointer; color: var(--texto-claro);">
                    <input type="checkbox" class="carrossel-item-dia-semana" data-dia="${dia}" ${checked} style="width:auto; height:auto; margin:0; cursor:pointer;"> ${dia}
                </label>
            `;
        }).join('');

        fieldsHTML += `
            <div style="margin-top: 10px; padding: 10px; border-radius: 8px; background: rgba(0, 75, 135, 0.05); border: 1px solid rgba(0, 75, 135, 0.1);">
                <span style="font-size: 0.75rem; font-weight: 800; color: var(--petro-azul); display: block; margin-bottom: 6px; letter-spacing: 0.5px; text-transform: uppercase;">📅 PROGRAMAÇÃO DE VISIBILIDADE</span>
                <div class="cobel-form-grid-2" style="margin-bottom: 8px;">
                    <div class="cobel-form-grupo" style="margin-bottom: 0;">
                        <label style="font-size: 0.75rem; margin-bottom: 2px;">Início (Data e Hora):</label>
                        <input type="datetime-local" class="carrossel-item-inicio" value="${dataInicioVal}" style="font-size: 0.8rem; padding: 4px;">
                    </div>
                    <div class="cobel-form-grupo" style="margin-bottom: 0;">
                        <label style="font-size: 0.75rem; margin-bottom: 2px;">Fim (Data e Hora):</label>
                        <input type="datetime-local" class="carrossel-item-fim" value="${dataFimVal}" style="font-size: 0.8rem; padding: 4px;">
                    </div>
                </div>

                <div class="cobel-form-grid-2" style="margin-bottom: 8px;">
                    <div class="cobel-form-grupo" style="margin-bottom: 0;">
                        <label style="font-size: 0.75rem; margin-bottom: 2px;">⏰ Hora de Entrada (sem data):</label>
                        <input type="time" class="carrossel-item-hora-inicio" value="${horaInicioVal}" style="font-size: 0.8rem; padding: 4px;">
                    </div>
                    <div class="cobel-form-grupo" style="margin-bottom: 0;">
                        <label style="font-size: 0.75rem; margin-bottom: 2px;">⏰ Hora de Saída (sem data):</label>
                        <input type="time" class="carrossel-item-hora-fim" value="${horaFimVal}" style="font-size: 0.8rem; padding: 4px;">
                    </div>
                </div>

                <div class="cobel-form-grupo" style="margin-bottom: 0;">
                    <label style="font-size: 0.75rem; margin-bottom: 4px;">Exibir nos Dias da Semana:</label>
                    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                        ${diasSemanaHTML}
                    </div>
                </div>
            </div>
        `;

        return `
            <div class="cobel-carrossel-card" data-index="${index}">
                <div class="cobel-carrossel-card-preview">
                    ${previewHTML}
                </div>
                <div class="cobel-carrossel-card-info">
                    ${fieldsHTML}
                </div>
                <div class="cobel-carrossel-card-controles">
                    <div>
                        <button class="cobel-btn-ordenar" onclick="cobelCarrosselMover(${index}, -1)">⬆️</button>
                        <button class="cobel-btn-ordenar" onclick="cobelCarrosselMover(${index}, 1)">⬇️</button>
                    </div>
                    <button class="cobel-btn-excluir" onclick="cobelCarrosselExcluir(${index})" style="margin-top:10px; width:100%;">❌ Excluir</button>
                </div>
            </div>
        `;
    }).join('');
}

function cobelCarrosselMudarTipo(index, novoTipo) {
    cobelLerListasDaMemoriaHTML();
    const listaAtual = cobelObterListaCarrosselAdmin();
    const item = listaAtual[index];
    const urlAnterior = item.url;
    const legendaAnterior = item.legenda;
    
    // Reseta propriedades
    delete item.titulo;
    delete item.texto;
    delete item.url;
    delete item.legenda;
    delete item.tipo;
    delete item.fotos;
    delete item.intervaloFotoMs;
    delete item.efeitoTransicao;
    
    if (novoTipo === "multifotos") {
        item.tipo = "multifotos";
        item.fotos = (urlAnterior && urlAnterior !== 'imagens/seu_arquivo.jpg') ? [urlAnterior] : [];
        item.legenda = legendaAnterior || "";
        item.intervaloFotoMs = 4000;
        item.efeitoTransicao = "kenburns";
    } else if (novoTipo === "texto") {
        item.titulo = "Novo Card";
        item.texto = "Insira o texto aqui...";
    } else if (novoTipo === "iframe") {
        item.url = "https://";
        item.tipo = "iframe";
        item.legenda = "";
    } else if (novoTipo === "voos") {
        item.tipo = "voos";
    } else if (novoTipo === "brasileirao") {
        item.tipo = "brasileirao";
    } else if (novoTipo === "copa") {
        item.tipo = "copa";
    } else {
        item.url = "imagens/seu_arquivo.jpg";
        item.legenda = "Legenda do slide";
    }
    
    cobelCarrosselRenderLista();
}

function cobelCarrosselAdicionarTexto() {
    cobelLerListasDaMemoriaHTML();
    cobelObterListaCarrosselAdmin().push({ titulo: "Novo Slide", texto: "Insira seu texto informativo aqui...", tempo: 10000 });
    cobelCarrosselRenderLista();
}

function cobelCarrosselAdicionarMidia() {
    cobelLerListasDaMemoriaHTML();
    cobelObterListaCarrosselAdmin().push({ url: "imagens/seu_arquivo.jpg", legenda: "Legenda da nova mídia", tempo: 10000 });
    cobelCarrosselRenderLista();
}

function cobelCarrosselAdicionarMultifotos() {
    cobelLerListasDaMemoriaHTML();
    const listaAtual = cobelObterListaCarrosselAdmin();
    listaAtual.push({
        tipo: "multifotos",
        fotos: [],
        legenda: "",
        intervaloFotoMs: 4000,
        efeitoTransicao: "kenburns",
        visivel: true
    });
    const novoIdx = listaAtual.length - 1;
    cobelCarrosselRenderLista();
    cobelAbrirGaleriaMultifotos(novoIdx);
}

function cobelMultifotosMoverFoto(slideIndex, fotoIndex, direcao) {
    cobelLerListasDaMemoriaHTML();
    const listaAtual = cobelObterListaCarrosselAdmin();
    const item = listaAtual[slideIndex];
    if (!item || !Array.isArray(item.fotos)) return;
    const novoIdx = fotoIndex + direcao;
    if (novoIdx < 0 || novoIdx >= item.fotos.length) return;
    const temp = item.fotos[fotoIndex];
    item.fotos[fotoIndex] = item.fotos[novoIdx];
    item.fotos[novoIdx] = temp;
    cobelCarrosselRenderLista();
}

function cobelMultifotosRemoverFoto(slideIndex, fotoIndex) {
    cobelLerListasDaMemoriaHTML();
    const listaAtual = cobelObterListaCarrosselAdmin();
    const item = listaAtual[slideIndex];
    if (!item || !Array.isArray(item.fotos)) return;
    item.fotos.splice(fotoIndex, 1);
    cobelCarrosselRenderLista();
}

function cobelCarrosselAtualizarUrl(index, valor) {
    cobelLerListasDaMemoriaHTML();
    cobelObterListaCarrosselAdmin()[index].url = valor.trim();
    cobelCarrosselRenderLista();
}

function cobelCarrosselExcluir(index) {
    cobelLerListasDaMemoriaHTML();
    cobelObterListaCarrosselAdmin().splice(index, 1);
    cobelCarrosselRenderLista();
}

function cobelCarrosselMover(index, direcao) {
    cobelLerListasDaMemoriaHTML();
    const listaAtual = cobelObterListaCarrosselAdmin();
    const novoIndex = index + direcao;
    if (novoIndex < 0 || novoIndex >= listaAtual.length) return;
    
    // Inverte os itens no array
    const temp = listaAtual[index];
    listaAtual[index] = listaAtual[novoIndex];
    listaAtual[novoIndex] = temp;
    
    cobelCarrosselRenderLista();
}

/**
 * Lê os campos digitados na interface da administração e os salva nas variáveis na memória do JS
 */
function cobelLerListasDaMemoriaHTML() {
    // 1. Lê Refeitório
    const refeitorioRows = document.querySelectorAll('#refeitorio-lista-rows tr');
    const novoRefeitorio = [];
    refeitorioRows.forEach(row => {
        const hora = row.querySelector('.refeitorio-hora-input').value.trim();
        const atividade = row.querySelector('.refeitorio-atividade-input').value.trim();
        if (hora || atividade) {
            novoRefeitorio.push({ hora, atividade });
        }
    });
    if (refeitorioRows.length > 0 || programacaoDia.length === 0) {
        programacaoDia = novoRefeitorio;
    }

    // 2. Lê Semana
    const semanaRows = document.querySelectorAll('#semana-lista-rows tr');
    const novaSemana = [];
    semanaRows.forEach(row => {
        const dia = row.querySelector('.semana-dia-input').value.trim();
        const evento = row.querySelector('.semana-evento-input').value.trim();
        if (dia || evento) {
            novaSemana.push({ dia, evento });
        }
    });
    if (semanaRows.length > 0 || programacaoSemana.length === 0) {
        programacaoSemana = novaSemana;
    }

    // 3. Lê Carrossel ativo no Admin (1 ou 2)
    const listaAtualCarrossel = cobelObterListaCarrosselAdmin();
    const carrosselCards = document.querySelectorAll('#carrossel-lista-cards .cobel-carrossel-card');
    const novosDestaques = [];
    carrosselCards.forEach(card => {
        const idx = parseInt(card.getAttribute('data-index'));
        const itemOriginal = listaAtualCarrossel[idx];
        if (!itemOriginal) return;
        const itemNovo = { ...itemOriginal };

        const inputTitulo = card.querySelector('.carrossel-item-titulo');
        const inputTexto = card.querySelector('.carrossel-item-texto');
        const inputUrl = card.querySelector('.carrossel-item-url');
        const inputLegenda = card.querySelector('.carrossel-item-legenda');
        const inputIntervaloFoto = card.querySelector('.carrossel-item-intervalo-foto');
        const selectEfeitoTransicao = card.querySelector('.carrossel-item-efeito-transicao');

        delete itemNovo.titulo;
        delete itemNovo.texto;
        delete itemNovo.url;
        delete itemNovo.legenda;
        delete itemNovo.fotos;
        delete itemNovo.intervaloFotoMs;
        delete itemNovo.efeitoTransicao;

        if (itemOriginal.tipo === "multifotos") {
            itemNovo.tipo = "multifotos";
            itemNovo.fotos = Array.isArray(itemOriginal.fotos) ? [...itemOriginal.fotos] : [];
            itemNovo.legenda = inputLegenda ? inputLegenda.value.trim() : (itemOriginal.legenda || '');
            const seg = inputIntervaloFoto ? parseFloat(inputIntervaloFoto.value) : NaN;
            itemNovo.intervaloFotoMs = (!isNaN(seg) && seg >= 1) ? Math.round(seg * 1000) : (itemOriginal.intervaloFotoMs || 4000);
            itemNovo.efeitoTransicao = selectEfeitoTransicao ? selectEfeitoTransicao.value : (itemOriginal.efeitoTransicao || 'kenburns');
        } else if (inputTitulo && inputTexto) {
            itemNovo.titulo = inputTitulo.value.trim();
            itemNovo.texto = inputTexto.value.trim();
            delete itemNovo.tipo;
        } else if (inputUrl && inputLegenda) {
            itemNovo.url = inputUrl.value.trim();
            itemNovo.legenda = inputLegenda.value.trim();
            if (itemOriginal.tipo === "iframe" || itemOriginal.tipo === "url") {
                itemNovo.tipo = "iframe";
            }
        } else if (itemOriginal.tipo === "voos") {
            itemNovo.tipo = "voos";
        } else if (itemOriginal.tipo === "brasileirao") {
            itemNovo.tipo = "brasileirao";
        } else if (itemOriginal.tipo === "copa") {
            itemNovo.tipo = "copa";
        } else {
            if (itemOriginal.url) itemNovo.url = itemOriginal.url;
            if (itemOriginal.legenda) itemNovo.legenda = itemOriginal.legenda;
            if (itemOriginal.tipo) itemNovo.tipo = itemOriginal.tipo;
        }

        const inputTempo = card.querySelector('.carrossel-item-tempo');
        if (inputTempo && inputTempo.value.trim()) {
            itemNovo.tempo = parseInt(inputTempo.value.trim());
        } else {
            delete itemNovo.tempo;
        }

        const inputVisivel = card.querySelector('.carrossel-item-visivel');
        if (inputVisivel) {
            itemNovo.visivel = inputVisivel.checked;
        } else {
            itemNovo.visivel = true;
        }

        // Lê campos de agendamento temporal e semanal
        const inputInicio = card.querySelector('.carrossel-item-inicio');
        if (inputInicio && inputInicio.value) {
            itemNovo.dataInicio = inputInicio.value.replace("T", " ");
        } else {
            delete itemNovo.dataInicio;
        }

        const inputFim = card.querySelector('.carrossel-item-fim');
        if (inputFim && inputFim.value) {
            itemNovo.dataFim = inputFim.value.replace("T", " ");
        } else {
            delete itemNovo.dataFim;
        }

        const inputHoraInicio = card.querySelector('.carrossel-item-hora-inicio');
        if (inputHoraInicio && inputHoraInicio.value) {
            itemNovo.horaInicio = inputHoraInicio.value.trim();
        } else {
            delete itemNovo.horaInicio;
        }

        const inputHoraFim = card.querySelector('.carrossel-item-hora-fim');
        if (inputHoraFim && inputHoraFim.value) {
            itemNovo.horaFim = inputHoraFim.value.trim();
        } else {
            delete itemNovo.horaFim;
        }

        const checkboxesDias = card.querySelectorAll('.carrossel-item-dia-semana:checked');
        if (checkboxesDias.length > 0) {
            itemNovo.diasSemana = Array.from(checkboxesDias).map(cb => cb.getAttribute('data-dia'));
        } else {
            delete itemNovo.diasSemana;
        }

        novosDestaques.push(itemNovo);
    });
    if (carrosselCards.length > 0 || listaAtualCarrossel.length === 0) {
        cobelDefinirListaCarrosselAdmin(novosDestaques);
    }
}

/**
 * Função utilitária para fazer commit de arquivos no GitHub usando a REST API
 */
async function cobelGitCommitFile(owner, repo, branch, token, path, contentBase64, message) {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    
    // 1. Tenta pegar o SHA do arquivo anterior se ele existir (obrigatório para updates)
    let sha = null;
    try {
        const getRes = await fetch(`${url}?ref=${branch}`, {
            headers: {
                'Authorization': `token ${token}`,
                'Accept': 'application/vnd.github.v3+json'
            }
        });
        if (getRes.ok) {
            const fileInfo = await getRes.json();
            sha = fileInfo.sha;
        }
    } catch (e) {
        console.log("Arquivo não existe no repositório ainda, será criado um novo.");
    }

    // 2. Cria o body do commit
    const body = {
        message: message,
        content: contentBase64,
        branch: branch
    };
    if (sha) body.sha = sha;

    // 3. PUT request para commitar
    const putRes = await fetch(url, {
        method: 'PUT',
        headers: {
            'Authorization': `token ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/vnd.github.v3+json'
        },
        body: JSON.stringify(body)
    });

    if (!putRes.ok) {
        const errText = await putRes.text();
        throw new Error(`Erro na API do GitHub: ${putRes.status} - ${errText}`);
    }
    return await putRes.json();
}

/**
 * Agrupa toda a configuração da tela administrativa e envia para o GitHub Pages (config.json)
 */
async function cobelSalvarConfiguracaoCompleta() {
    // 1. Lê os dados atuais digitados nas tabelas/lists
    cobelLerListasDaMemoriaHTML();
    
    // 2. Lê as configurações gerais dos inputs
    const selTemaEvento = document.getElementById('cfg-temaEvento');
    const selIntensidadeTema = document.getElementById('cfg-intensidadeTema');
    if (selTemaEvento) {
        CONFIG_GLOBAL.temaEvento = selTemaEvento.value || 'nenhum';
        CONFIG_GLOBAL.temaNatal = CONFIG_GLOBAL.temaEvento === 'natal';
    }
    if (selIntensidadeTema) {
        CONFIG_GLOBAL.intensidadeTema = selIntensidadeTema.value || 'media';
    }
    CONFIG_GLOBAL.agendamentoTemas = cobelLerAgendaTemasHTML();
    const temaResolvido = resolverTemaAtivoDashboard();
    aplicarTemaEventoDashboard(temaResolvido.tema, temaResolvido.intensidade);
    cobelAtualizarStatusTemaAtivoAdmin();
    const inpSensorInicio = document.getElementById('admin-sensor-inicio');
    const inpSensorMax = document.getElementById('admin-sensor-max');
    if (!CONFIG_GLOBAL.fila) CONFIG_GLOBAL.fila = { ...FILA_REFEITORIO_PADRAO };
    if (inpSensorInicio) {
        CONFIG_GLOBAL.fila.inicioContagem = Math.max(0, Math.min(30, parseInt(inpSensorInicio.value, 10) || 0));
    }
    if (inpSensorMax) {
        CONFIG_GLOBAL.fila.limiteMaximo = Math.max(5, Math.min(40, parseInt(inpSensorMax.value, 10) || 10));
    }
    CONFIG_GLOBAL.textos.cabecalhoTitulo = document.getElementById('cfg-cabecalhoTitulo').value.trim();
    CONFIG_GLOBAL.textos.cabecalhoSubtitulo = document.getElementById('cfg-cabecalhoSubtitulo').value.trim();
    CONFIG_GLOBAL.textos.tituloProgramacao = document.getElementById('cfg-tituloProgramacao').value.trim();
    CONFIG_GLOBAL.textos.rodapeTicker = document.getElementById('cfg-rodapeTicker').value.trim();
    CONFIG_GLOBAL.votacao.urlInteracaoForm = document.getElementById('cfg-urlInteracaoForm').value.trim();
    CONFIG_GLOBAL.votacao.urlBoasVindas = document.getElementById('cfg-urlBoasVindas').value.trim();
    CONFIG_GLOBAL.votacao.sheetId = document.getElementById('cfg-sheetId').value.trim();
    CONFIG_GLOBAL.votacao.sheetName = document.getElementById('cfg-sheetName').value.trim();
    CONFIG_GLOBAL.votacao.urlAppsScript = document.getElementById('cfg-urlAppsScript').value.trim();
    CONFIG_GLOBAL.textos.tituloVotacaoPC = document.getElementById('cfg-tituloVotacaoPC').value.trim();
    CONFIG_GLOBAL.textos.tituloVotacaoMobile = document.getElementById('cfg-tituloVotacaoMobile').value.trim();
    CONFIG_GLOBAL.textos.subtituloVotacao = document.getElementById('cfg-subtituloVotacao').value.trim();
    CONFIG_GLOBAL.textos.textoVotacaoPCInstrucao = document.getElementById('cfg-textoVotacaoPCInstrucao').value.trim();
    CONFIG_GLOBAL.textos.rotuloVotacaoFilme = document.getElementById('cfg-rotuloVotacaoFilme').value.trim();
    const elTitD2 = document.getElementById('cfg-tituloDestaques2');
    if (elTitD2) CONFIG_GLOBAL.textos.tituloDestaques2 = elTitD2.value.trim() || "🌟 DESTAQUES EXTRAS";
    if (!CONFIG_GLOBAL.galeria) CONFIG_GLOBAL.galeria = {};
    const elGalTit = document.getElementById('cfg-galeriaTitulo');
    if (elGalTit) CONFIG_GLOBAL.galeria.titulo = elGalTit.value.trim() || "📸 MOMENTOS P-53";
    const elGalAlb = document.getElementById('cfg-galeriaAlbum');
    if (elGalAlb) CONFIG_GLOBAL.galeria.albumGoogleFotos = elGalAlb.value.trim();
    CONFIG_GLOBAL.galeria.albuns = cobelLerAlbunsGoogleHTML();
    const elGalPas = document.getElementById('cfg-galeriaPasta');
    if (elGalPas) CONFIG_GLOBAL.galeria.pastaLocal = elGalPas.value.trim() || "imagens/galeria";
    const elGalVel = document.getElementById('cfg-galeriaSegundosPorFoto');
    if (elGalVel) CONFIG_GLOBAL.galeria.segundosPorFoto = Math.max(3, parseInt(elGalVel.value.trim(), 10) || 12);
    CONFIG_GLOBAL.sistemas.intervaloCarrosselPadraoMs = parseInt(document.getElementById('cfg-intervaloCarrosselPadraoMs').value.trim()) || 10000;
    CONFIG_GLOBAL.seguranca.senhaAdmin = document.getElementById('cfg-senhaAdmin').value.trim();

    // 3. Lê credenciais do GitHub
    const owner = document.getElementById('git-owner').value.trim();
    const repo = document.getElementById('git-repo').value.trim();
    const branch = document.getElementById('git-branch').value.trim() || 'main';
    const token = document.getElementById('git-token').value.trim();

    const statusDiv = document.getElementById('cobel-status-global');
    const saveBtn = document.getElementById('cobel-btn-salvar-geral');

    if (!owner || !repo || !token) {
        alert("⚠️ ATENÇÃO: Para salvar as configurações de forma persistente, você precisa preencher o Dono, Repositório e Token do GitHub na aba 'Integração GitHub'.");
        cobelAbrirAba(null, 'tab-github');
        const tabGithubLink = document.querySelector('[onclick*="tab-github"]');
        if (tabGithubLink) {
            document.querySelectorAll('.cobel-tab-link').forEach(l => l.classList.remove('active'));
            tabGithubLink.classList.add('active');
        }
        return;
    }

    if (/\s/.test(owner) || /\s/.test(repo)) {
        alert("⚠️ ATENÇÃO: O Dono ou o Repositório do GitHub não podem conter espaços! Por favor, corrija na aba 'Integração GitHub'. (Exemplo correto: Dono: cobelp53 | Repositório: dashboard)");
        cobelAbrirAba(null, 'tab-github');
        const tabGithubLink = document.querySelector('[onclick*="tab-github"]');
        if (tabGithubLink) {
            document.querySelectorAll('.cobel-tab-link').forEach(l => l.classList.remove('active'));
            tabGithubLink.classList.add('active');
        }
        return;
    }

    // Salva as credenciais do GitHub no localStorage do navegador para comodidade
    localStorage.setItem('cobel_git_owner', owner);
    localStorage.setItem('cobel_git_repo', repo);
    localStorage.setItem('cobel_git_branch', branch);
    localStorage.setItem('cobel_git_token', token);

    // Salva na configuração global para compartilhar dados públicos do repositório com outros dispositivos (como celular)
    CONFIG_GLOBAL.github = {
        owner: owner,
        repo: repo,
        branch: branch
    };

    // Feedback visual de salvamento
    if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#dbeafe';
        statusDiv.style.color = '#1e40af';
        statusDiv.style.borderLeft = '4px solid #3b82f6';
        statusDiv.innerText = "⏳ Conectando à API do GitHub e enviando arquivo de configuração config.json...";
    }
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerText = "⏳ Salvando...";
    }

    try {
        // Monta o JSON final correspondente
        const configOutput = {
            CONFIG_GLOBAL,
            programacaoDia,
            programacaoSemana,
            destaques,
            destaques2
        };
        const configStr = JSON.stringify(configOutput, null, 2);
        // Codifica a string JSON em Base64 de forma segura contra acentos/UTF-8
        const configBase64 = btoa(unescape(encodeURIComponent(configStr)));

        // Realiza o commit no GitHub
        await cobelGitCommitFile(owner, repo, branch, token, "config.json", configBase64, "chore: atualizacao de configuracoes via painel admin");

        if (statusDiv) {
            statusDiv.style.background = '#dcfce7';
            statusDiv.style.color = '#166534';
            statusDiv.style.borderLeft = '4px solid #22c55e';
            statusDiv.innerText = "✨ Configurações salvas e publicadas no GitHub com sucesso! O site principal atualizará sozinho nas telas em cerca de 1 a 2 minutos.";
        }
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerText = "💾 Salvar Tudo no GitHub";
        }

        // Atualiza a tela de visualização por trás imediatamente
        inicializarTextosInterface();
        renderizarProgramacao();
        renderizarCarrossel();
        renderizarCarrossel2();
        cobelPopulaFormularios(); // Re-popula para garantir índices corretos

        setTimeout(() => {
            if (statusDiv) statusDiv.style.display = 'none';
        }, 8000);

    } catch (erro) {
        console.error("Erro ao commitar config.json no GitHub:", erro);
        if (statusDiv) {
            statusDiv.style.background = '#fee2e2';
            statusDiv.style.color = '#991b1b';
            statusDiv.style.borderLeft = '4px solid #ef4444';
            statusDiv.innerText = `❌ Falha ao tentar salvar no GitHub: ${erro.message}`;
        }
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerText = "💾 Salvar Tudo no GitHub";
        }
    }
}

/**
 * Faz upload de imagem/vídeo para a pasta imagens/ do GitHub e adiciona ao carrossel
 */
async function cobelCarrosselFazerUpload(inputElement) {
    const file = inputElement.files[0];
    if (!file) return;

    const owner = document.getElementById('git-owner').value.trim();
    const repo = document.getElementById('git-repo').value.trim();
    const branch = document.getElementById('git-branch').value.trim() || 'main';
    const token = document.getElementById('git-token').value.trim();

    if (!owner || !repo || !token) {
        alert("⚠️ ATENÇÃO: Configure e salve as credenciais do GitHub na aba 'Integração GitHub' antes de fazer upload de arquivos.");
        inputElement.value = '';
        cobelAbrirAba(null, 'tab-github');
        const tabGithubLink = document.querySelector('[onclick*="tab-github"]');
        if (tabGithubLink) {
            document.querySelectorAll('.cobel-tab-link').forEach(l => l.classList.remove('active'));
            tabGithubLink.classList.add('active');
        }
        return;
    }

    if (/\s/.test(owner) || /\s/.test(repo)) {
        alert("⚠️ ATENÇÃO: O Dono ou o Repositório do GitHub não podem conter espaços! Por favor, corrija na aba 'Integração GitHub'. (Exemplo correto: Dono: cobelp53 | Repositório: dashboard)");
        inputElement.value = '';
        cobelAbrirAba(null, 'tab-github');
        const tabGithubLink = document.querySelector('[onclick*="tab-github"]');
        if (tabGithubLink) {
            document.querySelectorAll('.cobel-tab-link').forEach(l => l.classList.remove('active'));
            tabGithubLink.classList.add('active');
        }
        return;
    }

    const statusDiv = document.getElementById('cobel-status-global');
    if (statusDiv) {
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#dbeafe';
        statusDiv.style.color = '#1e40af';
        statusDiv.style.borderLeft = '4px solid #3b82f6';
        statusDiv.innerText = `⏳ Convertendo e enviando o arquivo ${file.name} para a pasta imagens/ no GitHub (isso pode levar alguns segundos dependendo do tamanho)...`;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
        try {
            const dataUrl = e.target.result;
            const base64Content = dataUrl.split(',')[1];
            
            // Corrige o nome do arquivo para evitar acentos e espaços estranhos
            const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, '_');
            const path = `imagens/${safeName}`;

            // 1. Commita o arquivo de mídia
            await cobelGitCommitFile(owner, repo, branch, token, path, base64Content, `media: upload do arquivo ${safeName} via painel admin`);

            // 2. Adiciona o slide na memória do carrossel selecionado no Admin (1 ou 2)
            cobelLerListasDaMemoriaHTML();
            cobelObterListaCarrosselAdmin().push({
                url: path,
                legenda: `Novo Slide - ${safeName.split('.')[0]}`
            });

            // 3. Salva a nova configuração com o slide adicionado no config.json do GitHub
            await cobelSalvarConfiguracaoCompleta();
            cobelCarregarMidiasGithub(true);

            alert(`🎉 Sucesso! O arquivo ${safeName} foi enviado e adicionado ao carrossel.`);
        } catch (erro) {
            console.error("Erro no upload do arquivo:", erro);
            alert(`❌ Falha no upload do arquivo de mídia: ${erro.message}`);
            if (statusDiv) statusDiv.style.display = 'none';
        } finally {
            inputElement.value = '';
        }
    };
    
    // Lê o arquivo como DataURL (Base64)
    reader.readAsDataURL(file);
}

/**
 * Dispara manualmente o workflow update_voos.yml no GitHub Actions (exclusivo quando clicado pelo Admin)
 */
async function cobelDispararAtualizacaoVoos(silencioso = false) {
    // Nunca dispara POST automaticamente em background para evitar alertas de DLP na rede Petrobras
    if (silencioso) return;

    const botao = document.getElementById('cobel-btn-atualizar-voos');
    const statusTxt = document.getElementById('cobel-status-voos-acao');
    const caixaLog = document.getElementById('cobel-status-log');

    const owner = (document.getElementById('git-owner')?.value || localStorage.getItem('cobel_git_owner') || CONFIG_GLOBAL.github?.owner || 'cobelp53').trim();
    const repo = (document.getElementById('git-repo')?.value || localStorage.getItem('cobel_git_repo') || CONFIG_GLOBAL.github?.repo || 'dashboard').trim();
    const branch = (document.getElementById('git-branch')?.value || localStorage.getItem('cobel_git_branch') || CONFIG_GLOBAL.github?.branch || 'main').trim();
    const token = (document.getElementById('git-token')?.value || localStorage.getItem('cobel_git_token') || '').trim();

    if (!token) {
        alert("⚠️ ATENÇÃO: Insira seu GitHub Token na aba 'Integração GitHub' para poder disparar a atualização remota.");
        return;
    }

    if (botao) {
        botao.disabled = true;
        botao.innerText = "⏳ Consultando SITAER via GitHub...";
    }
    if (statusTxt) {
        statusTxt.style.color = "#2563eb";
        statusTxt.innerText = "Disparando robô do SITAER na nuvem...";
    }

    try {
        const dispatchUrl = `https://api.github.com/repos/${owner}/${repo}/actions/workflows/update_voos.yml/dispatches`;
        const res = await fetch(dispatchUrl, {
            method: 'POST',
            headers: {
                'Authorization': `token ${token}`,
                'Accept': 'application/vnd.github.v3+json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ ref: branch })
        });

        if (!res.ok) {
            const errTxt = await res.text();
            throw new Error(`HTTP ${res.status}: ${errTxt}`);
        }

        if (statusTxt) {
            statusTxt.style.color = "#d97706";
            statusTxt.innerText = "⏳ Robô iniciado! Aguardando ~18s para sincronizar os voos...";
        }

        const horaLog = new Date().toLocaleTimeString('pt-BR');
        if (caixaLog) {
            caixaLog.innerHTML = `<span class="cobel-log-info">[${horaLog}] 🚁 Workflow SITAER (P-53) disparado no GitHub Actions.</span><br>` + caixaLog.innerHTML;
        }

        setTimeout(async () => {
            await buscarDadosVoos();
            if (statusTxt) {
                statusTxt.style.color = "#16a34a";
                statusTxt.innerText = `✅ Atualizado (${dadosVoosSitaer.ultima_atualizacao}) — ${dadosVoosSitaer.voos?.length || 0} voo(s)!`;
            }
            if (botao) {
                botao.disabled = false;
                botao.innerText = "🔄 Atualizar Voos do SITAER Agora";
            }
        }, 18000);

        setTimeout(() => buscarDadosVoos(), 32000);

    } catch (erro) {
        console.error("Erro ao disparar atualização de voos:", erro);
        if (statusTxt) {
            statusTxt.style.color = "#dc2626";
            statusTxt.innerText = `❌ Erro: ${erro.message}`;
        }
        if (botao) {
            botao.disabled = false;
            botao.innerText = "🔄 Atualizar Voos do SITAER Agora";
        }
    }
}

/**
 * Envia um sinal para o Google Apps Script instruindo a limpeza de todas as linhas de votação da planilha
 */
async function cobelLimparPlanilhaVotos() {
    const botao = document.getElementById('cobel-btn-limpar');
    const statusTxt = document.getElementById('cobel-status-acao');
    const caixaLog = document.getElementById('cobel-status-log');
    const scriptUrl = CONFIG_GLOBAL.votacao.urlAppsScript;

    if (!confirm("⚠️ ATENÇÃO: Deseja realmente zerar todos os votos coletados na planilha? Esta ação é irreversível.")) {
        return;
    }

    if (!scriptUrl || scriptUrl.includes("COLE_AQUI_A_SUA_NOVA_URL")) {
        alert("Erro: Configure a URL do Apps Script primeiro.");
        return;
    }

    if (botao) {
        botao.disabled = true;
        botao.innerText = "⏳ Limpando planilha, aguarde...";
    }
    if (statusTxt) {
        statusTxt.style.color = "#2563eb";
        statusTxt.innerText = "Conectando ao servidor Google...";
    }

    try {
        const urlLimpeza = `${scriptUrl}?acao=limpar_votacao`;
        await fetch(urlLimpeza, { method: 'GET', mode: 'no-cors', cache: 'no-cache' });

        if (statusTxt) {
            statusTxt.style.color = "#16a34a";
            statusTxt.innerText = "✨ Sucesso! O comando de limpeza foi enviado.";
        }
        if (botao) {
            botao.innerText = "🗑️ Limpar Todos os Votos Atuais";
            botao.disabled = false;
        }

        const agora = new Date().toLocaleTimeString('pt-BR');
        if (caixaLog) {
            caixaLog.innerHTML = `<p style="color:#16a34a; margin: 4px 0;">[${agora}] SUCESSO: Comando de limpeza enviado à nuvem do Google.</p>` + caixaLog.innerHTML;
        }

        // Aguarda animação e recarrega o gráfico limpo
        setTimeout(() => {
            if (statusTxt) statusTxt.innerText = "";
            carregarGraficoVotacao();
        }, 3000);

    } catch (erro) {
        console.error("Falha ao limpar planilha:", erro);
        if (statusTxt) {
            statusTxt.style.color = "#dc2626";
            statusTxt.innerText = "❌ Falha na conexão local.";
        }
        if (botao) {
            botao.innerText = "🗑️ Limpar Todos os Votos Atuais";
            botao.disabled = false;
        }
    }
}


// =========================================================================
// 🔄 SISTEMA AUTO-ATUALIZADOR DE CÓDIGO E CONFIGURAÇÃO (SOMENTE GET)
// =========================================================================

const VERSAO_CODIGO_ATUAL = '3.30';
let ultimaAssinaturaConfig = '';
let verificadorAtualizacoesIniciado = false;

function painelAdminEstaAberto() {
    const telaAdmin = document.getElementById('cobel-tela-admin');
    if (!telaAdmin) return false;
    return window.getComputedStyle(telaAdmin).display !== 'none';
}

function podeRecarregarComSeguranca() {
    try {
        const ultimoReload = parseInt(sessionStorage.getItem('cobel_ultimo_reload_ts') || '0', 10);
        if (ultimoReload && (Date.now() - ultimoReload) < 300000) {
            // Trava anti-loop: nunca recarrega mais de uma vez a cada 5 minutos
            return false;
        }
        sessionStorage.setItem('cobel_ultimo_reload_ts', String(Date.now()));
    } catch (e) {}
    return true;
}

/**
 * Verifica se houve uma nova versão de código publicada (comparando script.js?v=X.Y no index.html).
 * Não usa ETag/Last-Modified para evitar falsos reloads por proxy corporativo ou commits automáticos do Actions.
 */
async function verificarAtualizacoes() {
    if (painelAdminEstaAberto()) return;

    try {
        const resposta = await fetch(`./index.html?_cb=${Date.now()}`, { cache: 'no-store' });
        if (!resposta.ok) return;

        const html = await resposta.text();
        const match = html.match(/script\.js\?v=([0-9.]+)/i);
        if (!match || !match[1]) return;

        const versaoNoServidor = match[1];
        if (versaoNoServidor !== VERSAO_CODIGO_ATUAL && podeRecarregarComSeguranca()) {
            console.log(`Nova versão de código detectada (${VERSAO_CODIGO_ATUAL} -> ${versaoNoServidor})! Reiniciando painel...`);
            window.location.reload();
        }
    } catch (erro) {
        console.warn('Não foi possível verificar atualizações de código:', erro.message);
    }
}

/**
 * Busca config.json sem cache via GET (100% compatível com DLP corporativo)
 */
async function buscarConfigJsonSemCache() {
    const resposta = await fetch(`./config.json?_cb=${Date.now()}`, { cache: 'no-store' });
    if (!resposta.ok) return null;
    const config = await resposta.json();
    if (!config || typeof config !== 'object' || !config.CONFIG_GLOBAL) return null;
    return config;
}

function aplicarConfiguracaoObjeto(config) {
    if (!config || typeof config !== 'object') return;
    if (config.CONFIG_GLOBAL) {
        const filaAnterior = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila) || FILA_REFEITORIO_PADRAO;
        CONFIG_GLOBAL = {
            ...config.CONFIG_GLOBAL,
            fila: {
                ...FILA_REFEITORIO_PADRAO,
                ...filaAnterior,
                ...(config.CONFIG_GLOBAL.fila || {})
            }
        };
    }
    if (config.programacaoDia) programacaoDia = config.programacaoDia;
    if (config.programacaoSemana) programacaoSemana = config.programacaoSemana;
    if (config.destaques) destaques = config.destaques;
    if (config.destaques2) destaques2 = config.destaques2;
}

/**
 * Verifica periodicamente se o config.json foi alterado (via Painel Admin ou GitHub)
 * e atualiza banners, textos e programação automaticamente na tela da TV sem recarregar a página
 */
async function verificarAtualizacaoConfig() {
    if (painelAdminEstaAberto()) return;

    try {
        const config = await buscarConfigJsonSemCache();
        if (!config) return;

        const novaAssinatura = JSON.stringify(config);
        if (!ultimaAssinaturaConfig) {
            ultimaAssinaturaConfig = novaAssinatura;
            return;
        }

        if (novaAssinatura !== ultimaAssinaturaConfig) {
            console.log('Nova configuração (config.json) detectada! Atualizando painel automaticamente...');
            ultimaAssinaturaConfig = novaAssinatura;
            aplicarConfiguracaoObjeto(config);

            // Força anti-cache nas mídias locais (novos banners ou imagens substituídas)
            versaoMidiaCarrossel = Date.now();

            inicializarTextosInterface();
            { const _tr = resolverTemaAtivoDashboard(); aplicarTemaEventoDashboard(_tr.tema, _tr.intensidade); }
            renderizarProgramacao();
            atualizarStatusFilaRefeitorio();

            clearTimeout(timerCarrossel);
            indiceImagem = 0;
            renderizarCarrossel();
            iniciarCarrossel();

            clearTimeout(timerCarrossel2);
            indiceImagem2 = 0;
            renderizarCarrossel2();
            iniciarCarrossel2();

            atualizarSlideVoosNaTela();
            gerarQRCodes();
            adaptarLinkVotacaoMobile();
        }
    } catch (erro) {
        console.warn('Não foi possível verificar atualizações do config.json:', erro.message);
    }
}

/**
 * Inicia os temporizadores para verificação automática de updates (código e config.json)
 */
function iniciarVerificadorAtualizacoes() {
    if (verificadorAtualizacoesIniciado) return;
    verificadorAtualizacoesIniciado = true;

    // 1. Checagem de mudanças de código (index.html -> script.js?v=...)
    const intervaloCodigoMs = Math.max(CONFIG_GLOBAL.sistemas?.frequenciaChecagemCommitMs || 180000, 120000);
    setTimeout(verificarAtualizacoes, 60000);
    setInterval(verificarAtualizacoes, intervaloCodigoMs);

    // 2. Checagem rápida de mudanças de conteúdo/banners (config.json) a cada 60 segundos
    setTimeout(verificarAtualizacaoConfig, 60000);
    setInterval(verificarAtualizacaoConfig, 60000);
}


// =========================================================================
// 🚦 DISPARADOR PRINCIPAL DO CARREGAMENTO DO PAINEL (ON-LOAD)
// =========================================================================

/**
 * Tenta carregar a configuração dinâmica do config.json (sempre sem cache)
 */
async function carregarConfiguracao() {
    try {
        const config = await buscarConfigJsonSemCache();
        if (config) {
            aplicarConfiguracaoObjeto(config);
            ultimaAssinaturaConfig = JSON.stringify(config);
            console.log("Configurações dinâmicas carregadas com sucesso (sem cache).");
        } else {
            console.warn("config.json não pôde ser carregado, usando fallbacks locais.");
        }
    } catch (erro) {
        console.warn("Erro ao ler config.json (isso é normal localmente sem servidor), usando padrões locais:", erro.message);
    }
}

// =========================================================================
// ⚽ LÓGICA E INTEGRAÇÃO DO WIDGET DO BRASILEIRÃO SÉRIE A
// =========================================================================

const clubesBrasileirao = {
    "Palmeiras": { sigla: "PAL", cor1: "#006437", cor2: "#ffffff", escudo: "imagens/escudos/palmeiras.png" },
    "Flamengo": { sigla: "FLA", cor1: "#c00000", cor2: "#000000", escudo: "imagens/escudos/flamengo.svg" },
    "Cruzeiro": { sigla: "CRU", cor1: "#003399", cor2: "#ffffff", escudo: "imagens/escudos/cruzeiro.svg" },
    "Athletico-PR": { sigla: "CAP", cor1: "#c00000", cor2: "#000000", escudo: "imagens/escudos/athletico-pr.png" },
    "Fluminense": { sigla: "FLU", cor1: "#800020", cor2: "#006633", escudo: "imagens/escudos/fluminense.svg" },
    "Atlético-MG": { sigla: "CAM", cor1: "#000000", cor2: "#ffffff", escudo: "imagens/escudos/atletico-mg.svg" },
    "Bahia": { sigla: "BAH", cor1: "#002f6c", cor2: "#e00000", escudo: "imagens/escudos/bahia.svg" },
    "Santos": { sigla: "SAN", cor1: "#ffffff", cor2: "#000000", escudo: "imagens/escudos/santos.svg" },
    "São Paulo": { sigla: "SAO", cor1: "#c00000", cor2: "#000000", escudo: "imagens/escudos/sao-paulo.svg" },
    "Red Bull Bragantino": { sigla: "RBB", cor1: "#ffffff", cor2: "#c00000", escudo: "imagens/escudos/bragantino.png" },
    "Bragantino": { sigla: "RBB", cor1: "#ffffff", cor2: "#c00000", escudo: "imagens/escudos/bragantino.png" },
    "Botafogo": { sigla: "BOT", cor1: "#000000", cor2: "#ffffff", escudo: "imagens/escudos/botafogo.svg" },
    "Coritiba": { sigla: "CFC", cor1: "#00552b", cor2: "#ffffff", escudo: "imagens/escudos/coritiba.svg" },
    "Vasco": { sigla: "VAS", cor1: "#000000", cor2: "#ffffff", escudo: "imagens/escudos/vasco.svg" },
    "Vitória": { sigla: "VIT", cor1: "#c00000", cor2: "#000000", escudo: "imagens/escudos/vitoria.png" },
    "Mirassol": { sigla: "MIR", cor1: "#fdd000", cor2: "#006400", escudo: "imagens/escudos/mirassol.png" },
    "Internacional": { sigla: "INT", cor1: "#e50000", cor2: "#ffffff", escudo: "imagens/escudos/internacional.svg" },
    "Corinthians": { sigla: "COR", cor1: "#000000", cor2: "#ffffff", escudo: "imagens/escudos/corinthians.svg" },
    "Grêmio": { sigla: "GRE", cor1: "#0d80bf", cor2: "#000000", escudo: "imagens/escudos/gremio.svg" },
    "Remo": { sigla: "REM", cor1: "#001a40", cor2: "#ffffff", escudo: "imagens/escudos/remo.png" },
    "Chapecoense": { sigla: "CHA", cor1: "#007a3d", cor2: "#ffffff", escudo: "imagens/escudos/chapecoense.png" },
    "Fortaleza": { sigla: "FOR", cor1: "#002b66", cor2: "#e00000", escudo: "imagens/escudos/fortaleza.png" },
    "Juventude": { sigla: "JUV", cor1: "#008000", cor2: "#ffffff", escudo: "imagens/escudos/juventude.svg" },
    "Sport": { sigla: "SPO", cor1: "#c00000", cor2: "#000000", escudo: "imagens/escudos/sport.svg" },
    "Ceará": { sigla: "CEA", cor1: "#000000", cor2: "#ffffff", escudo: "imagens/escudos/ceara.svg" },
    "Criciúma": { sigla: "CRI", cor1: "#fdd000", cor2: "#000000", escudo: "imagens/escudos/criciuma.png" },
    "Cuiabá": { sigla: "CUI", cor1: "#006400", cor2: "#fdd000", escudo: "imagens/escudos/cuiaba.svg" },
    "Atlético-GO": { sigla: "ACG", cor1: "#c00000", cor2: "#000000", escudo: "imagens/escudos/atletico-go.svg" }
};

let dadosBrasileirao = null;

function obterInfoClube(nome, siglaParam) {
    if (!nome && !siglaParam) return { sigla: "TBD", cor1: "#334155", cor2: "#64748b", escudo: "" };
    if (nome && clubesBrasileirao[nome]) return clubesBrasileirao[nome];
    
    for (const k in clubesBrasileirao) {
        if (clubesBrasileirao[k].sigla === siglaParam || clubesBrasileirao[k].sigla === nome) {
            return clubesBrasileirao[k];
        }
    }
    
    return {
        sigla: siglaParam || (nome ? nome.substring(0, 3).toUpperCase() : "TBD"),
        cor1: "#1e293b",
        cor2: "#475569",
        escudo: ""
    };
}

function gerarHTMLClubeEscudo(nome, siglaParam) {
    const info = obterInfoClube(nome, siglaParam);
    const sigla = siglaParam || info.sigla || (nome ? nome.substring(0, 3).toUpperCase() : "TBD");
    const cor1 = info.cor1 || "#1e293b";
    const cor2 = info.cor2 || "#ffffff";
    const escudoUrl = info.escudo;

    if (escudoUrl) {
        return `
            <span class="escudo-clube-wrapper" title="${nome || sigla}">
                <img class="escudo-clube-img" src="${escudoUrl}" alt="${sigla}" loading="lazy" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
                <span class="escudo-clube-fallback" style="display:none; background: linear-gradient(135deg, ${cor1}, ${cor2});">${sigla}</span>
            </span>
        `;
    } else {
        return `
            <span class="escudo-clube-wrapper" title="${nome || sigla}">
                <span class="escudo-clube-fallback" style="background: linear-gradient(135deg, ${cor1}, ${cor2});">${sigla}</span>
            </span>
        `;
    }
}

function normalizarClubeBrasileirao(nomeRaw, siglaRaw) {
    const mapaNomes = {
        "Flamengo": ["Flamengo", "FLA"],
        "Palmeiras": ["Palmeiras", "PAL"],
        "Cruzeiro": ["Cruzeiro", "CRU"],
        "Fluminense": ["Fluminense", "FLU"],
        "Athletico Paranaense": ["Athletico-PR", "CAP"],
        "Athletico-PR": ["Athletico-PR", "CAP"],
        "Bahia": ["Bahia", "BAH"],
        "Atlético-MG": ["Atlético-MG", "CAM"],
        "Atletico-MG": ["Atlético-MG", "CAM"],
        "Santos": ["Santos", "SAN"],
        "Red Bull Bragantino": ["Red Bull Bragantino", "RBB"],
        "Bragantino": ["Red Bull Bragantino", "RBB"],
        "São Paulo": ["São Paulo", "SAO"],
        "Sao Paulo": ["São Paulo", "SAO"],
        "Botafogo": ["Botafogo", "BOT"],
        "Coritiba": ["Coritiba", "CFC"],
        "Vasco da Gama": ["Vasco", "VAS"],
        "Vasco": ["Vasco", "VAS"],
        "Vitória": ["Vitória", "VIT"],
        "Vitoria": ["Vitória", "VIT"],
        "Grêmio": ["Grêmio", "GRE"],
        "Gremio": ["Grêmio", "GRE"],
        "Mirassol": ["Mirassol", "MIR"],
        "Internacional": ["Internacional", "INT"],
        "Corinthians": ["Corinthians", "COR"],
        "Remo": ["Remo", "REM"],
        "Chapecoense": ["Chapecoense", "CHA"]
    };
    const mapaSiglas = { "BRA": "RBB", "REMO": "REM" };
    const nLimpo = (nomeRaw || "").trim();
    const sLimpa = (siglaRaw || "").trim().toUpperCase();
    if (mapaNomes[nLimpo]) return { nome: mapaNomes[nLimpo][0], sigla: mapaNomes[nLimpo][1] };
    const sNorm = mapaSiglas[sLimpa] || sLimpa;
    for (const k in mapaNomes) {
        if (mapaNomes[k][1] === sNorm) return { nome: mapaNomes[k][0], sigla: mapaNomes[k][1] };
    }
    return { nome: nLimpo || sNorm, sigla: sNorm ? sNorm.substring(0, 3) : "TBD" };
}

function formatarDataEventoBrasileirao(isoStr) {
    if (!isoStr) return { texto: "A definir", curta: "", ts: 0 };
    const dt = new Date(isoStr);
    if (isNaN(dt.getTime())) return { texto: "A definir", curta: "", ts: 0 };
    const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const diaSem = dias[dt.getDay()];
    const dd = String(dt.getDate()).padStart(2, '0');
    const mm = String(dt.getMonth() + 1).padStart(2, '0');
    const hh = String(dt.getHours()).padStart(2, '0');
    const min = String(dt.getMinutes()).padStart(2, '0');
    return {
        texto: `${diaSem} ${dd}/${mm} • ${hh}:${min}`,
        curta: `${dd}/${mm}`,
        ts: dt.getTime()
    };
}

function gerarHTMLSlideBrasileirao() {
    const dados = dadosBrasileirao || {};
    const rodadaAtual = dados.rodada_atual || 33;
    const ultimaAtualizacao = dados.ultima_atualizacao || "";
    const jogos = dados.jogos || [];
    const tabela = dados.tabela || [];

    const aoVivo = jogos.filter(j => j.status === "aovivo");
    const finalizados = jogos.filter(j => j.status === "finalizado");
    const agendados = jogos.filter(j => j.status === "agendado");

    let htmlJogosAoVivo = '';
    if (aoVivo.length > 0) {
        htmlJogosAoVivo = `
            <div class="brasileirao-ao-vivo-secao">
                <span class="brasileirao-badge-aovivo">🔴 AO VIVO</span>
                <div class="brasileirao-jogos-aovivo-lista">
                    ${aoVivo.map(j => `
                        <div class="brasileirao-card-jogo aovivo">
                            <div class="brasileirao-time col-time-home">
                                ${gerarHTMLClubeEscudo(j.mandante, j.mandante_sigla)}
                                <span class="nome-time">${j.mandante_sigla || j.mandante}</span>
                            </div>
                            <div class="brasileirao-placar aovivo">
                                <span class="gols">${j.gols_mandante !== null ? j.gols_mandante : 0}</span>
                                <span class="vs">x</span>
                                <span class="gols">${j.gols_visitante !== null ? j.gols_visitante : 0}</span>
                                <span class="tempo-jogo">${j.tempo || "Ao vivo"}</span>
                            </div>
                            <div class="brasileirao-time col-time-away">
                                <span class="nome-time">${j.visitante_sigla || j.visitante}</span>
                                ${gerarHTMLClubeEscudo(j.visitante, j.visitante_sigla)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    const htmlFinalizados = finalizados.map(j => {
        const dataCurta = j.data_curta || ((j.data && /\d{2}\/\d{2}/.test(j.data)) ? j.data.match(/\d{2}\/\d{2}/)[0] : '');
        return `
            <div class="brasileirao-card-jogo" title="${j.data || ''}">
                <div class="brasileirao-time col-time-home">
                    ${gerarHTMLClubeEscudo(j.mandante, j.mandante_sigla)}
                    <span class="nome-time">${j.mandante_sigla || j.mandante}</span>
                </div>
                <div class="brasileirao-placar ${dataCurta ? 'com-data-curta' : ''}">
                    <div class="placar-gols-linha">
                        <span class="gols">${j.gols_mandante}</span>
                        <span class="vs">-</span>
                        <span class="gols">${j.gols_visitante}</span>
                    </div>
                    ${dataCurta ? `<span class="data-jogo-finalizado">${dataCurta}</span>` : ''}
                </div>
                <div class="brasileirao-time col-time-away">
                    <span class="nome-time">${j.visitante_sigla || j.visitante}</span>
                    ${gerarHTMLClubeEscudo(j.visitante, j.visitante_sigla)}
                </div>
            </div>
        `;
    }).join('');

    const htmlAgendados = agendados.map(j => `
        <div class="brasileirao-card-jogo agendado">
            <div class="brasileirao-time col-time-home">
                ${gerarHTMLClubeEscudo(j.mandante, j.mandante_sigla)}
                <span class="nome-time">${j.mandante_sigla || j.mandante}</span>
            </div>
            <div class="brasileirao-placar agendado">
                <span class="data-jogo">${j.data || 'A definir'}</span>
            </div>
            <div class="brasileirao-time col-time-away">
                <span class="nome-time">${j.visitante_sigla || j.visitante}</span>
                ${gerarHTMLClubeEscudo(j.visitante, j.visitante_sigla)}
            </div>
        </div>
    `).join('');

    const htmlTabelaLinhas = tabela.map(t => {
        let badgeClass = 'pos-neutra';
        if (t.posicao <= 4) badgeClass = 'pos-libertadores';
        else if (t.posicao <= 6) badgeClass = 'pos-pre-liberta';
        else if (t.posicao <= 12) badgeClass = 'pos-sul-americana';
        else if (t.posicao >= 17) badgeClass = 'pos-z4';

        const sgTexto = t.sg > 0 ? `+${t.sg}` : `${t.sg}`;

        return `
            <tr class="${badgeClass}-linha">
                <td class="col-pos"><span class="badge-pos ${badgeClass}">${t.posicao}º</span></td>
                <td class="col-time">
                    ${gerarHTMLClubeEscudo(t.time, t.sigla)}
                    <span class="nome-clube-tabela">${t.time}</span>
                </td>
                <td class="col-pts"><strong>${t.pontos}</strong></td>
                <td class="col-dado">${t.jogos}</td>
                <td class="col-dado">${t.vitorias}</td>
                <td class="col-dado">${sgTexto}</td>
            </tr>
        `;
    }).join('');

    return `
        <div class="brasileirao-widget-container">
            <div class="brasileirao-header">
                <h2>⚽ BRASILEIRÃO • SÉRIE A</h2>
                <p>Rodada ${rodadaAtual} • Resultados, Agenda e Classificação${ultimaAtualizacao ? ` • 🔄 ${ultimaAtualizacao}` : ''}</p>
            </div>

            ${htmlJogosAoVivo}

            <div class="brasileirao-colunas-container">
                <!-- Coluna 1: Jogos da Rodada -->
                <div class="brasileirao-coluna brasileirao-coluna-jogos">
                    <h3>📅 JOGOS DA RODADA</h3>
                    <div class="brasileirao-secao-jogos">
                        <div class="brasileirao-subtitulo-jogos">PRÓXIMAS PARTIDAS</div>
                        <div class="brasileirao-lista-jogos">
                            ${htmlAgendados || '<p class="sem-jogos">Nenhuma partida agendada.</p>'}
                        </div>

                        <div class="brasileirao-subtitulo-jogos">ÚLTIMOS RESULTADOS</div>
                        <div class="brasileirao-lista-jogos">
                            ${htmlFinalizados || '<p class="sem-jogos">Nenhum resultado registrado.</p>'}
                        </div>
                    </div>
                </div>

                <!-- Coluna 2: Tabela de Classificação -->
                <div class="brasileirao-coluna brasileirao-coluna-tabela">
                    <div class="brasileirao-tabela-header-flex">
                        <h3>🏆 CLASSIFICAÇÃO</h3>
                        <div class="brasileirao-legenda-tabela">
                            <span class="legenda-item"><span class="cor-legenda lib"></span> G-4</span>
                            <span class="legenda-item"><span class="cor-legenda pre"></span> Pré</span>
                            <span class="legenda-item"><span class="cor-legenda sula"></span> Sula</span>
                            <span class="legenda-item"><span class="cor-legenda z4"></span> Z-4</span>
                        </div>
                    </div>
                    <div class="brasileirao-tabela-wrapper">
                        <table class="brasileirao-tabela">
                            <thead>
                                <tr>
                                    <th class="col-pos">#</th>
                                    <th class="col-time">Clube</th>
                                    <th class="col-pts">PTS</th>
                                    <th class="col-dado">J</th>
                                    <th class="col-dado">V</th>
                                    <th class="col-dado">SG</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${htmlTabelaLinhas}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function atualizarSlideBrasileiraoNaTela() {
    const containers = document.querySelectorAll('.slide-brasileirao-container');
    if (containers.length > 0) {
        const html = gerarHTMLSlideBrasileirao();
        containers.forEach(el => {
            el.innerHTML = html;
        });
    }
}

/**
 * Consulta ao vivo a API pública da ESPN via requisições exclusivamente GET (CORS aberto, sem chave)
 */
async function buscarBrasileiraoDiretoESPN() {
    const urlStandings = "https://site.api.espn.com/apis/v2/sports/soccer/bra.1/standings";
    const urlScoreboard = "https://site.api.espn.com/apis/site/v2/sports/soccer/bra.1/scoreboard";

    const [resSt, resSb] = await Promise.all([
        fetch(urlStandings, { cache: 'no-store' }),
        fetch(urlScoreboard, { cache: 'no-store' })
    ]);

    if (!resSt.ok || !resSb.ok) return null;
    const [stData, sbBase] = await Promise.all([resSt.json(), resSb.json()]);

    // 1. Extrai Tabela de Classificação
    const entries = stData?.children?.[0]?.standings?.entries || [];
    const tabela = entries.map((entry, idx) => {
        const team = entry.team || {};
        const norm = normalizarClubeBrasileirao(team.displayName || team.name, team.abbreviation);
        const stats = {};
        (entry.stats || []).forEach(s => {
            if (s.name && s.value !== undefined) stats[s.name] = Math.round(Number(s.value));
        });
        return {
            posicao: stats.rank || (idx + 1),
            time: norm.nome,
            sigla: norm.sigla,
            pontos: stats.points || 0,
            jogos: stats.gamesPlayed || 0,
            vitorias: stats.wins || 0,
            empates: stats.ties || 0,
            derrotas: stats.losses || 0,
            sg: stats.pointDifferential || 0
        };
    }).sort((a, b) => a.posicao - b.posicao);

    if (tabela.length < 10) return null;

    // 2. Identifica datas de jogos em [-7 dias, +12 dias] no calendário da temporada
    const calendario = sbBase?.leagues?.[0]?.calendar || [];
    const hojeMs = Date.now();
    const datasYMD = [];

    calendario.forEach(calStr => {
        const dtStr = String(calStr).substring(0, 10);
        const partes = dtStr.split('-');
        if (partes.length === 3) {
            const dtCal = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]), 12, 0, 0);
            const diffDias = (dtCal.getTime() - hojeMs) / 86400000;
            if (diffDias >= -7.5 && diffDias <= 12.5) {
                datasYMD.push(dtStr.replace(/-/g, ''));
            }
        }
    });

    const promessasDatas = datasYMD.map(ymd =>
        fetch(`${urlScoreboard}?dates=${ymd}`, { cache: 'no-store' })
            .then(r => r.ok ? r.json() : null)
            .catch(() => null)
    );
    const respostasDatas = await Promise.all(promessasDatas);

    const eventosMap = new Map();
    if (Array.isArray(sbBase.events)) {
        sbBase.events.forEach(ev => { if (ev && ev.id) eventosMap.set(ev.id, ev); });
    }
    respostasDatas.forEach(d => {
        if (d && Array.isArray(d.events)) {
            d.events.forEach(ev => { if (ev && ev.id) eventosMap.set(ev.id, ev); });
        }
    });

    const aovivo = [];
    const agendados = [];
    const finalizados = [];

    eventosMap.forEach(ev => {
        const comp = ev?.competitions?.[0];
        const competitors = comp?.competitors || [];
        if (competitors.length < 2) return;

        const cHome = competitors.find(c => c.homeAway === "home") || competitors[0];
        const cAway = competitors.find(c => c.homeAway === "away") || competitors[1];

        const mNorm = normalizarClubeBrasileirao(cHome?.team?.displayName, cHome?.team?.abbreviation);
        const vNorm = normalizarClubeBrasileirao(cAway?.team?.displayName, cAway?.team?.abbreviation);

        const state = ev?.status?.type?.state || "pre";
        const shortDetail = ev?.status?.type?.shortDetail || "";
        const dtInfo = formatarDataEventoBrasileirao(ev.date);
        const estadio = comp?.venue?.fullName || "";

        const golsM = parseInt(cHome?.score || "0", 10);
        const golsV = parseInt(cAway?.score || "0", 10);

        if (state === "post") {
            finalizados.push({
                id: ev.id,
                mandante: mNorm.nome,
                mandante_sigla: mNorm.sigla,
                visitante: vNorm.nome,
                visitante_sigla: vNorm.sigla,
                gols_mandante: isNaN(golsM) ? 0 : golsM,
                gols_visitante: isNaN(golsV) ? 0 : golsV,
                status: "finalizado",
                tempo: "FIM",
                data: dtInfo.texto,
                data_curta: dtInfo.curta,
                estadio: estadio,
                _ts: dtInfo.ts
            });
        } else if (state === "in") {
            aovivo.push({
                id: ev.id,
                mandante: mNorm.nome,
                mandante_sigla: mNorm.sigla,
                visitante: vNorm.nome,
                visitante_sigla: vNorm.sigla,
                gols_mandante: isNaN(golsM) ? 0 : golsM,
                gols_visitante: isNaN(golsV) ? 0 : golsV,
                status: "aovivo",
                tempo: shortDetail || "AO VIVO",
                data: dtInfo.texto,
                data_curta: dtInfo.curta,
                estadio: estadio,
                _ts: dtInfo.ts
            });
        } else {
            agendados.push({
                id: ev.id,
                mandante: mNorm.nome,
                mandante_sigla: mNorm.sigla,
                visitante: vNorm.nome,
                visitante_sigla: vNorm.sigla,
                gols_mandante: null,
                gols_visitante: null,
                status: "agendado",
                tempo: "AGENDADO",
                data: dtInfo.texto,
                data_curta: dtInfo.curta,
                estadio: estadio,
                _ts: dtInfo.ts
            });
        }
    });

    agendados.sort((a, b) => a._ts - b._ts);
    finalizados.sort((a, b) => b._ts - a._ts);
    aovivo.sort((a, b) => a._ts - b._ts);

    const jogosCombinados = [...aovivo, ...agendados.slice(0, 8), ...finalizados.slice(0, 8)].map(j => {
        const copia = { ...j };
        delete copia._ts;
        return copia;
    });

    const maxJogos = Math.max(...tabela.map(t => t.jogos || 0), 33);
    const agora = new Date();
    const dd = String(agora.getDate()).padStart(2, '0');
    const mm = String(agora.getMonth() + 1).padStart(2, '0');
    const yyyy = agora.getFullYear();
    const hh = String(agora.getHours()).padStart(2, '0');
    const min = String(agora.getMinutes()).padStart(2, '0');

    return {
        campeonato: "Campeonato Brasileiro Série A 2026",
        rodada_atual: Math.min(38, Math.max(1, maxJogos)),
        ultima_atualizacao: `${dd}/${mm}/${yyyy} ${hh}:${min}`,
        jogos: jogosCombinados,
        tabela: tabela
    };
}

async function buscarDadosBrasileirao() {
    // 1. Camada Principal: Busca ao vivo diretamente na API pública da ESPN (apenas GET, sem bloqueio DLP)
    try {
        const dadosAoVivo = await buscarBrasileiraoDiretoESPN();
        if (dadosAoVivo && Array.isArray(dadosAoVivo.tabela) && dadosAoVivo.tabela.length >= 10) {
            dadosBrasileirao = dadosAoVivo;
            localStorage.setItem('cobel_brasileirao_dados', JSON.stringify(dadosBrasileirao));
            atualizarSlideBrasileiraoNaTela();
            console.log(`Dados do Brasileirão atualizados ao vivo via ESPN (${dadosBrasileirao.ultima_atualizacao}).`);
            return;
        }
    } catch (e) {
        console.warn("Aviso ao consultar ESPN diretamente, tentando espelhos do GitHub...", e.message);
    }

    // 2. Camada Secundária: Consulta simultânea do brasileirao_data.json (Local, GitHub Raw e GitHub API via GET)
    const owner = CONFIG_GLOBAL.github?.owner || 'cobelp53';
    const repo = CONFIG_GLOBAL.github?.repo || 'dashboard';
    const branch = CONFIG_GLOBAL.github?.branch || 'main';
    const ts = Date.now();

    const candidatos = [];
    const promLocal = fetch(`./brasileirao_data.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);
    const promRaw = fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/brasileirao_data.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);
    const promApi = fetch(`https://api.github.com/repos/${owner}/${repo}/contents/brasileirao_data.json?ref=${branch}&_cb=${ts}`, {
        headers: { 'Accept': 'application/vnd.github.v3+json' },
        cache: 'no-store'
    })
        .then(async r => {
            if (!r.ok) return null;
            const info = await r.json();
            if (!info || !info.content) return null;
            const jsonStr = decodeURIComponent(escape(atob(info.content.replace(/\s/g, ''))));
            return JSON.parse(jsonStr);
        })
        .catch(() => null);

    const resultados = await Promise.all([promLocal, promRaw, promApi]);
    resultados.forEach(d => {
        if (d && (Array.isArray(d.jogos) || Array.isArray(d.tabela))) {
            candidatos.push(d);
        }
    });

    if (candidatos.length > 0) {
        candidatos.sort((a, b) => parsearDataHoraAtualizacaoBR(b.ultima_atualizacao) - parsearDataHoraAtualizacaoBR(a.ultima_atualizacao));
        dadosBrasileirao = candidatos[0];
        localStorage.setItem('cobel_brasileirao_dados', JSON.stringify(dadosBrasileirao));
        atualizarSlideBrasileiraoNaTela();
        console.log(`Dados do Brasileirão sincronizados via repositório (${dadosBrasileirao.ultima_atualizacao || 'atual'}).`);
        return;
    }

    // 3. Fallback via cache no localStorage
    const cached = localStorage.getItem('cobel_brasileirao_dados');
    if (cached) {
        try {
            const parsed = JSON.parse(cached);
            if (parsed && parsed.rodada_atual >= 33) {
                dadosBrasileirao = parsed;
                atualizarSlideBrasileiraoNaTela();
                return;
            }
        } catch (e) {}
    }

    // 4. Fallback estático atualizado (Rodada 33 - Outubro/Novembro 2026)
    dadosBrasileirao = {
        campeonato: "Campeonato Brasileiro Série A 2026",
        rodada_atual: 33,
        ultima_atualizacao: "30/10/2026 16:04",
        jogos: [
            { id: 401841295, mandante: "Corinthians", mandante_sigla: "COR", visitante: "Mirassol", visitante_sigla: "MIR", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Sex 30/10 • 20:00", data_curta: "30/10", estadio: "Neo Química Arena" },
            { id: 401841294, mandante: "Coritiba", mandante_sigla: "CFC", visitante: "Vitória", visitante_sigla: "VIT", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Sáb 31/10 • 16:00", data_curta: "31/10", estadio: "Couto Pereira" },
            { id: 401841299, mandante: "Red Bull Bragantino", mandante_sigla: "RBB", visitante: "Santos", visitante_sigla: "SAN", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Seg 02/11 • 20:00", data_curta: "02/11", estadio: "Nabi Abi Chedid" },
            { id: 401841304, mandante: "Chapecoense", mandante_sigla: "CHA", visitante: "Mirassol", visitante_sigla: "MIR", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Ter 03/11 • 19:30", data_curta: "03/11", estadio: "Arena Condá" },
            { id: 401841301, mandante: "Internacional", mandante_sigla: "INT", visitante: "Coritiba", visitante_sigla: "CFC", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Ter 03/11 • 21:30", data_curta: "03/11", estadio: "Beira-Rio" },
            { id: 401841306, mandante: "Athletico-PR", mandante_sigla: "CAP", visitante: "Vasco", visitante_sigla: "VAS", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Qua 04/11 • 19:30", data_curta: "04/11", estadio: "Arena da Baixada" },
            { id: 401841307, mandante: "Flamengo", mandante_sigla: "FLA", visitante: "Grêmio", visitante_sigla: "GRE", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Qua 04/11 • 19:30", data_curta: "04/11", estadio: "Maracanã" },
            { id: 401841305, mandante: "Botafogo", mandante_sigla: "BOT", visitante: "Atlético-MG", visitante_sigla: "CAM", gols_mandante: null, gols_visitante: null, status: "agendado", tempo: "AGENDADO", data: "Qua 04/11 • 21:30", data_curta: "04/11", estadio: "Nilton Santos" },
            { id: 401841290, mandante: "Grêmio", mandante_sigla: "GRE", visitante: "Athletico-PR", visitante_sigla: "CAP", gols_mandante: 2, gols_visitante: 0, status: "finalizado", tempo: "FIM", data: "Qui 29/10 • 21:30", data_curta: "29/10", estadio: "Arena do Grêmio" },
            { id: 401841292, mandante: "Vasco", mandante_sigla: "VAS", visitante: "Flamengo", visitante_sigla: "FLA", gols_mandante: 1, gols_visitante: 4, status: "finalizado", tempo: "FIM", data: "Qui 29/10 • 20:00", data_curta: "29/10", estadio: "Nilton Santos" },
            { id: 401841288, mandante: "Atlético-MG", mandante_sigla: "CAM", visitante: "Cruzeiro", visitante_sigla: "CRU", gols_mandante: 0, gols_visitante: 1, status: "finalizado", tempo: "FIM", data: "Qui 29/10 • 19:30", data_curta: "29/10", estadio: "Arena MRV" },
            { id: 401841296, mandante: "Bahia", mandante_sigla: "BAH", visitante: "São Paulo", visitante_sigla: "SAO", gols_mandante: 3, gols_visitante: 2, status: "finalizado", tempo: "FIM", data: "Qua 28/10 • 21:30", data_curta: "28/10", estadio: "Fonte Nova" },
            { id: 401841297, mandante: "Remo", mandante_sigla: "REM", visitante: "Botafogo", visitante_sigla: "BOT", gols_mandante: 2, gols_visitante: 1, status: "finalizado", tempo: "FIM", data: "Qua 28/10 • 21:30", data_curta: "28/10", estadio: "Mangueirão" },
            { id: 401841289, mandante: "Fluminense", mandante_sigla: "FLU", visitante: "Internacional", visitante_sigla: "INT", gols_mandante: 2, gols_visitante: 1, status: "finalizado", tempo: "FIM", data: "Qua 28/10 • 19:30", data_curta: "28/10", estadio: "Maracanã" },
            { id: 401841291, mandante: "Red Bull Bragantino", mandante_sigla: "RBB", visitante: "Chapecoense", visitante_sigla: "CHA", gols_mandante: 3, gols_visitante: 0, status: "finalizado", tempo: "FIM", data: "Qua 28/10 • 19:30", data_curta: "28/10", estadio: "Nabi Abi Chedid" },
            { id: 401841293, mandante: "Santos", mandante_sigla: "SAN", visitante: "Palmeiras", visitante_sigla: "PAL", gols_mandante: 0, gols_visitante: 0, status: "finalizado", tempo: "FIM", data: "Qua 28/10 • 19:30", data_curta: "28/10", estadio: "Vila Belmiro" }
        ],
        tabela: [
            { posicao: 1, time: "Flamengo", sigla: "FLA", pontos: 73, jogos: 33, vitorias: 22, empates: 7, derrotas: 4, sg: 40 },
            { posicao: 2, time: "Palmeiras", sigla: "PAL", pontos: 70, jogos: 33, vitorias: 20, empates: 10, derrotas: 3, sg: 34 },
            { posicao: 3, time: "Cruzeiro", sigla: "CRU", pontos: 57, jogos: 33, vitorias: 17, empates: 6, derrotas: 10, sg: 6 },
            { posicao: 4, time: "Fluminense", sigla: "FLU", pontos: 54, jogos: 33, vitorias: 15, empates: 9, derrotas: 9, sg: 10 },
            { posicao: 5, time: "Athletico-PR", sigla: "CAP", pontos: 54, jogos: 33, vitorias: 15, empates: 9, derrotas: 9, sg: 10 },
            { posicao: 6, time: "Bahia", sigla: "BAH", pontos: 53, jogos: 33, vitorias: 14, empates: 11, derrotas: 8, sg: 6 },
            { posicao: 7, time: "Atlético-MG", sigla: "CAM", pontos: 50, jogos: 33, vitorias: 14, empates: 8, derrotas: 11, sg: 5 },
            { posicao: 8, time: "Santos", sigla: "SAN", pontos: 47, jogos: 33, vitorias: 12, empates: 11, derrotas: 10, sg: 2 },
            { posicao: 9, time: "Red Bull Bragantino", sigla: "RBB", pontos: 44, jogos: 33, vitorias: 12, empates: 8, derrotas: 13, sg: 4 },
            { posicao: 10, time: "São Paulo", sigla: "SAO", pontos: 43, jogos: 33, vitorias: 12, empates: 7, derrotas: 14, sg: 0 },
            { posicao: 11, time: "Botafogo", sigla: "BOT", pontos: 39, jogos: 33, vitorias: 10, empates: 9, derrotas: 14, sg: -8 },
            { posicao: 12, time: "Coritiba", sigla: "CFC", pontos: 39, jogos: 32, vitorias: 10, empates: 9, derrotas: 13, sg: -12 },
            { posicao: 13, time: "Vasco", sigla: "VAS", pontos: 38, jogos: 32, vitorias: 10, empates: 8, derrotas: 14, sg: -9 },
            { posicao: 14, time: "Vitória", sigla: "VIT", pontos: 38, jogos: 32, vitorias: 10, empates: 8, derrotas: 14, sg: -11 },
            { posicao: 15, time: "Grêmio", sigla: "GRE", pontos: 37, jogos: 33, vitorias: 9, empates: 10, derrotas: 14, sg: -7 },
            { posicao: 16, time: "Mirassol", sigla: "MIR", pontos: 37, jogos: 32, vitorias: 9, empates: 10, derrotas: 13, sg: -8 },
            { posicao: 17, time: "Internacional", sigla: "INT", pontos: 35, jogos: 33, vitorias: 8, empates: 11, derrotas: 14, sg: -5 },
            { posicao: 18, time: "Corinthians", sigla: "COR", pontos: 33, jogos: 32, vitorias: 8, empates: 9, derrotas: 15, sg: -8 },
            { posicao: 19, time: "Remo", sigla: "REM", pontos: 29, jogos: 33, vitorias: 6, empates: 11, derrotas: 16, sg: -15 },
            { posicao: 20, time: "Chapecoense", sigla: "CHA", pontos: 21, jogos: 32, vitorias: 4, empates: 9, derrotas: 19, sg: -34 }
        ]
    };
    atualizarSlideBrasileiraoNaTela();
}

// =========================================================================
// 🏆 LÓGICA E INTEGRAÇÃO DO WIDGET DA COPA DO MUNDO 2026
// =========================================================================

const traducaoPaisesCopa = {
    "Brazil": "Brasil", "Germany": "Alemanha", "Spain": "Espanha", "Argentina": "Argentina", "France": "França",
    "Belgium": "Bélgica", "Portugal": "Portugal", "Croatia": "Croácia", "Netherlands": "Holanda", "England": "Inglaterra",
    "Mexico": "México", "Italy": "Itália", "Uruguay": "Uruguai", "Colombia": "Colômbia", "Morocco": "Marrocos",
    "Switzerland": "Suíça", "Japan": "Japão", "South Korea": "Coreia do Sul", "United States": "Estados Unidos",
    "South Africa": "África do Sul", "Czech Republic": "República Tcheca", "Canada": "Canadá",
    "Bosnia and Herzegovina": "Bósnia e Herzegovina", "Paraguay": "Paraguai", "Haiti": "Haiti", "Scotland": "Escócia",
    "Australia": "Austrália", "Turkey": "Turquia", "Qatar": "Catar", "Ivory Coast": "Costa do Marfim",
    "Ecuador": "Equador", "Curaçao": "Curaçao", "Tunisia": "Tunísia", "Sweden": "Suécia", "Iran": "Irã",
    "New Zealand": "Nova Zelândia", "Saudi Arabia": "Arábia Saudita", "Cape Verde": "Cabo Verde", "Egypt": "Egito",
    "Senegal": "Senegal", "Iraq": "Iraque", "Norway": "Noruega", "Algeria": "Argélia", "Austria": "Áustria",
    "Jordan": "Jordânia", "Democratic Republic of the Congo": "RD do Congo", "Uzbekistan": "Uzbequistão", "Ghana": "Gana",
    "Panama": "Panamá", "Chile": "Chile", "Denmark": "Dinamarca", "Poland": "Polônia", "Ukraine": "Ucrânia",
    "Peru": "Peru", "Venezuela": "Venezuela"
};

const bandeirasPaisesCopa = {
    "Brazil": "🇧🇷", "Germany": "🇩🇪", "Spain": "🇪🇸", "Argentina": "🇦🇷", "France": "🇫🇷",
    "Belgium": "🇧🇪", "Portugal": "🇵🇹", "Croatia": "🇭🇷", "Netherlands": "🇳🇱", "England": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "Mexico": "🇲🇽", "Uruguay": "🇺🇾", "Colombia": "🇨🇴", "Morocco": "🇲🇦", "Switzerland": "🇨🇭",
    "Japan": "🇯🇵", "South Korea": "🇰🇷", "United States": "🇺🇸", "South Africa": "🇿🇦",
    "Czech Republic": "🇨🇿", "Canada": "🇨🇦", "Bosnia and Herzegovina": "🇧🇦", "Paraguay": "🇵🇾",
    "Haiti": "🇧🇭", "Scotland": "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "Australia": "🇦🇺", "Turkey": "🇹🇷", "Qatar": "🇶🇦",
    "Ivory Coast": "🇨🇮", "Ecuador": "🇪🇨", "Curaçao": "🇨🇼", "Tunisia": "🇹🇳", "Sweden": "🇸🇪",
    "Iran": "🇮🇷", "New Zealand": "🇳🇿", "Saudi Arabia": "🇸🇦", "Cape Verde": "🇨🇻", "Egypt": "🇪🇬",
    "Senegal": "🇸🇳", "Iraq": "🇮🇶", "Norway": "🇳🇴", "Algeria": "🇩🇿", "Austria": "🇦🇹",
    "Jordan": "🇯🇴", "Democratic Republic of the Congo": "🇨🇩", "Uzbekistan": "🇺🇿", "Ghana": "🇬🇭",
    "Panama": "🇵🇦", "Chile": "🇨🇱", "Denmark": "🇩🇰", "Poland": "🇵🇱", "Ukraine": "🇺🇦",
    "Peru": "🇵🇪", "Venezuela": "🇻🇪"
};

const fifaPaisesCopa = {
    "Canada": "CAN", "Mexico": "MEX", "United States": "USA",
    "Argentina": "ARG", "Brazil": "BRA", "France": "FRA",
    "Spain": "ESP", "England": "ENG", "Portugal": "POR",
    "Belgium": "BEL", "Croatia": "CRO", "Netherlands": "NED",
    "Italy": "ITA", "Germany": "GER", "Uruguay": "URU",
    "Colombia": "COL", "Morocco": "MAR", "Japan": "JPN",
    "Senegal": "SEN", "Ecuador": "ECU", "Switzerland": "SUI",
    "Algeria": "ALG", "Bosnia and Herzegovina": "BIH",
    "Democratic Republic of the Congo": "COD", "Ukraine": "UKR",
    "Poland": "POL", "Denmark": "DEN", "Chile": "CHI",
    "Panama": "PAN", "Ghana": "GHA", "Uzbekistan": "UZB",
    "Jordan": "JOR", "Peru": "PER", "Venezuela": "VEN",
    "Republic of Korea": "KOR", "South Korea": "KOR",
    "Czech Republic": "CZE", "South Africa": "RSA",
    "Qatar": "QAT", "Austria": "AUT",
    "Australia": "AUS", "Egypt": "EGY", "Cape Verde": "CPV",
    "Paraguay": "PAR", "Norway": "NOR"
};

let dadosJogosCopa = [];

function obterAbreviacaoFIFA(nome) {
    if (!nome) return "TBD";
    return fifaPaisesCopa[nome] || nome.substring(0, 3).toUpperCase();
}

function traduzirPaisCopa(nome) {
    if (!nome) return "TBD";
    return traducaoPaisesCopa[nome] || nome;
}

function obterBandeiraCopa(nome) {
    if (!nome) return "🏳️";
    return bandeirasPaisesCopa[nome] || "🏳️";
}

function formatarDataJogoCopa(localDateStr, stadiumId) {
    if (!localDateStr) return "";
    
    // Parse da data local: "DD/MM/YYYY HH:MM"
    const partes = localDateStr.split(" ");
    if (partes.length < 2) return localDateStr;
    const dataPartes = partes[0].split("/");
    const horaPartes = partes[1].split(":");
    if (dataPartes.length < 3 || horaPartes.length < 2) return localDateStr;
    
    const mes = parseInt(dataPartes[0]) - 1; // 0-based (Mês primeiro no formato MM/DD/YYYY da API)
    const dia = parseInt(dataPartes[1]);     // Dia segundo
    const ano = parseInt(dataPartes[2]);
    const hora = parseInt(horaPartes[0]);
    const minuto = parseInt(horaPartes[1]);
    
    const dataRef = new Date(ano, mes, dia, hora, minuto);
    
    // Converte o horário do estádio para o Horário de Brasília (UTC-3)
    let offsetHoras = 0;
    const sId = String(stadiumId);
    
    if (["1", "2", "3"].includes(sId)) {
        // México (CDMX, Guadalajara, Monterrey): CST (UTC-6) -> BRT (UTC-3) = +3h
        offsetHoras = 3;
    } else if (["4", "5", "6"].includes(sId)) {
        // EUA Central (Dallas, Houston, Kansas City): CDT (UTC-5) -> BRT (UTC-3) = +2h
        offsetHoras = 2;
    } else if (["7", "8", "9", "10", "11", "12"].includes(sId)) {
        // Costa Leste (Miami, New York, Boston, Philadelphia, Atlanta, Toronto): EDT (UTC-4) -> BRT (UTC-3) = +1h
        offsetHoras = 1;
    } else if (["13", "14", "15", "16"].includes(sId)) {
        // Costa Oeste (Los Angeles, San Francisco, Seattle, Vancouver): PDT (UTC-7) -> BRT (UTC-3) = +4h
        offsetHoras = 4;
    }
    
    dataRef.setHours(dataRef.getHours() + offsetHoras);
    
    const dd = String(dataRef.getDate()).padStart(2, '0');
    const mm = String(dataRef.getMonth() + 1).padStart(2, '0');
    const hh = String(dataRef.getHours()).padStart(2, '0');
    const min = String(dataRef.getMinutes()).padStart(2, '0');
    
    return `${dd}/${mm} - ${hh}:${min}`;
}

async function buscarDadosCopa() {
    const url = "https://worldcup26.ir/get/games";
    
    // 1. Tenta buscar da API oficial
    try {
        const res = await fetch(url);
        if (res.ok) {
            const data = await res.json();
            if (data && data.games && Array.isArray(data.games)) {
                dadosJogosCopa = data.games;
                localStorage.setItem('cobel_copa_jogos', JSON.stringify(dadosJogosCopa));
                console.log("Dados da Copa do Mundo 2026 atualizados via API oficial.");
                return;
            }
        }
    } catch (e) {
        console.warn("Bloqueado ou erro na API oficial, tentando espelho local...", e.message);
    }

    // 2. Tenta buscar do espelho local na própria hospedagem (atualizado pelo GitHub Actions)
    try {
        const res = await fetch(`./copa_data.json?v=${new Date().getTime()}`);
        if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data)) {
                dadosJogosCopa = data;
                localStorage.setItem('cobel_copa_jogos', JSON.stringify(dadosJogosCopa));
                console.log("Dados da Copa do Mundo 2026 atualizados via espelho local.");
                return;
            }
        }
    } catch (e) {
        console.warn("Erro ao buscar espelho local copa_data.json:", e.message);
    }

    // 3. Fallback final usando cache ou dados estáticos atualizados
    const cached = localStorage.getItem('cobel_copa_jogos');
    if (cached) {
        dadosJogosCopa = JSON.parse(cached);
    } else {
        // Dados estáticos estritamente atualizados como plano de fundo offline
        dadosJogosCopa = [
            { id: "81", home_team_name_en: "United States", away_team_name_en: "Bosnia and Herzegovina", home_score: "2", away_score: "0", finished: "TRUE", time_elapsed: "finished", local_date: "07/01/2026 17:00", stadium_id: "99", type: "r32" },
            { id: "82", home_team_name_en: "Belgium", away_team_name_en: "Senegal", home_score: "3", away_score: "2", finished: "TRUE", time_elapsed: "finished", local_date: "07/01/2026 13:00", stadium_id: "99", type: "r32" },
            { id: "83", home_team_name_en: "Portugal", away_team_name_en: "Croatia", home_score: "2", away_score: "1", finished: "TRUE", time_elapsed: "finished", local_date: "07/02/2026 19:00", stadium_id: "99", type: "r32" },
            { id: "84", home_team_name_en: "Spain", away_team_name_en: "Austria", home_score: "2", away_score: "0", finished: "TRUE", time_elapsed: "finished", local_date: "07/02/2026 12:00", stadium_id: "99", type: "r32" },
            { id: "85", home_team_name_en: "Switzerland", away_team_name_en: "Algeria", home_score: "2", away_score: "0", finished: "TRUE", time_elapsed: "finished", local_date: "07/03/2026 09:00", stadium_id: "99", type: "r32" },
            { id: "80", home_team_name_en: "England", away_team_name_en: "Democratic Republic of the Congo", home_score: "2", away_score: "1", finished: "TRUE", time_elapsed: "finished", local_date: "07/01/2026 21:00", stadium_id: "99", type: "r32" },
            { id: "86", home_team_name_en: "Australia", away_team_name_en: "Egypt", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/03/2026 15:00", stadium_id: "99", type: "r32" },
            { id: "87", home_team_name_en: "Argentina", away_team_name_en: "Cape Verde", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/03/2026 19:00", stadium_id: "99", type: "r32" },
            { id: "88", home_team_name_en: "Colombia", away_team_name_en: "Ghana", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/03/2026 22:30", stadium_id: "99", type: "r32" },
            { id: "89", home_team_name_en: "Canada", away_team_name_en: "Morocco", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/04/2026 14:00", stadium_id: "99", type: "r32" },
            { id: "90", home_team_name_en: "Paraguay", away_team_name_en: "France", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/04/2026 18:00", stadium_id: "99", type: "r32" },
            { id: "91", home_team_name_en: "Brazil", away_team_name_en: "Norway", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/05/2026 17:00", stadium_id: "99", type: "r32" },
            { id: "92", home_team_name_en: "Mexico", away_team_name_en: "England", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/05/2026 21:00", stadium_id: "99", type: "r32" },
            { id: "93", home_team_name_en: "Portugal", away_team_name_en: "Spain", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/06/2026 16:00", stadium_id: "99", type: "r32" },
            { id: "94", home_team_name_en: "United States", away_team_name_en: "Belgium", home_score: "0", away_score: "0", finished: "FALSE", time_elapsed: "notstarted", local_date: "07/06/2026 21:00", stadium_id: "99", type: "r32" }
        ];
    }
}

// =========================================================================
// 🚁 LÓGICA E INTEGRAÇÃO DO INFORMATIVO DE VOOS SITAER (P-53)
// =========================================================================

let dadosVoosSitaer = {
    plataforma: "P-53",
    codigo_plataforma: "6228",
    ultima_atualizacao: "27/10/2026 15:24",
    voos: [
        {
            id: 1,
            numero_voo: "509595941",
            prefixo: "PR-OTS",
            modelo: "H175",
            rota: "P-53",
            status: "Voo Finalizado",
            horario_programado: "",
            previsao_decolagem: "09:45",
            horario_real: "--:--",
            previsao_retorno: "11:17",
            observacao: "ATRASO DEVIDO A CONDIÇÕES OPERACIONAIS.",
            cod_empresa: "126",
            logo_empresa: "https://sitaer-infovoo.petrobras.com.br/GetCompanyImage.aspx?codEmpresa=126"
        },
        {
            id: 2,
            numero_voo: "509595985",
            prefixo: "PR-JKM",
            modelo: "S-92A",
            rota: "P-53",
            status: "Voo Finalizado",
            horario_programado: "",
            previsao_decolagem: "13:00",
            horario_real: "--:--",
            previsao_retorno: "14:38",
            observacao: "",
            cod_empresa: "123",
            logo_empresa: "https://sitaer-infovoo.petrobras.com.br/GetCompanyImage.aspx?codEmpresa=123"
        },
        {
            id: 3,
            numero_voo: "509595774",
            prefixo: "PR-OTS",
            modelo: "H175",
            rota: "FPAN",
            status: "Decolagem",
            horario_programado: "",
            previsao_decolagem: "13:25",
            horario_real: "--:--",
            previsao_retorno: "14:53",
            observacao: "",
            cod_empresa: "126",
            logo_empresa: "https://sitaer-infovoo.petrobras.com.br/GetCompanyImage.aspx?codEmpresa=126"
        }
    ]
};

function obterClasseStatusVoo(status) {
    if (!status) return "status-previsto";
    const s = status.toLowerCase();
    if (s.includes("finalizado") || s.includes("corte") || s.includes("desembarcando")) return "status-finalizado";
    if (s.includes("decolagem") || s.includes("pouso") || s.includes("acionamento")) return "status-em-voo";
    if (s.includes("check in") || s.includes("checkin") || s.includes("briefing") || s.includes("embarque") || s.includes("embarcando")) return "status-embarque";
    if (s.includes("atrasado") || s.includes("cancelado") || s.includes("interrompido") || s.includes("transferido") || s.includes("meteorolog") || s.includes("aguardando") || s.includes("suspenso")) return "status-alerta";
    return "status-previsto";
}

function gerarHTMLSlideVoos() {
    const dados = dadosVoosSitaer || {};
    const voos = dados.voos || [];
    const ultimaAtualizacao = dados.ultima_atualizacao || new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    let htmlConteudoVoos = '';
    if (voos.length === 0) {
        htmlConteudoVoos = `
            <div class="voos-vazio-box">
                <div class="voos-vazio-icone">🚁</div>
                <h3>Nenhum voo programado no momento para a P-53</h3>
                <p>O painel consulta automaticamente o SITAER e exibirá as partidas, chegadas e status assim que houver voos cadastrados no dia.</p>
                <span class="voos-vazio-tag">Unidade: P-53 (Cód. SITAER 6228) • Atualizado: ${ultimaAtualizacao}</span>
            </div>
        `;
    } else {
        const linhasVoos = voos.map(v => {
            const statusClass = obterClasseStatusVoo(v.status);
            const logoHtml = v.logo_empresa
                ? `<img src="${v.logo_empresa}" alt="Cia" class="voo-logo-cia" onerror="this.style.display='none';">`
                : `<span class="voo-icone-cia">🚁</span>`;

            return `
                <tr class="voo-linha">
                    <td class="col-voo-num">
                        <div class="voo-cia-wrapper">
                            ${logoHtml}
                            <div class="voo-identificacao">
                                <span class="voo-numero">${v.numero_voo || '--'}</span>
                                <span class="voo-prefixo">${v.prefixo || ''}</span>
                            </div>
                        </div>
                    </td>
                    <td class="col-voo-modelo"><span class="badge-modelo">${v.modelo || '--'}</span></td>
                    <td class="col-voo-rota"><strong>${v.rota || 'P-53'}</strong></td>
                    <td class="col-voo-status"><span class="badge-status-voo ${statusClass}">${v.status || 'Previsto'}</span></td>
                    <td class="col-voo-hora">${v.horario_programado || ''}</td>
                    <td class="col-voo-hora">${v.previsao_decolagem || '--:--'}</td>
                    <td class="col-voo-hora">${v.horario_real && v.horario_real !== '00:00' ? v.horario_real : ''}</td>
                    <td class="col-voo-hora">${v.previsao_retorno || '--:--'}</td>
                    <td class="col-voo-obs">${v.observacao || ''}</td>
                </tr>
            `;
        }).join('');

        htmlConteudoVoos = `
            <div class="voos-tabela-wrapper">
                <table class="voos-tabela">
                    <thead>
                        <tr>
                            <th class="col-voo-num">Empresa / nº do voo</th>
                            <th class="col-voo-modelo">Mod. Aeronave</th>
                            <th class="col-voo-rota">Rota</th>
                            <th class="col-voo-status">Status</th>
                            <th class="col-voo-hora">Horário programado</th>
                            <th class="col-voo-hora">Horário previsto</th>
                            <th class="col-voo-hora">Horário real</th>
                            <th class="col-voo-hora">Prev. retorno</th>
                            <th class="col-voo-obs">Observação</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${linhasVoos}
                    </tbody>
                </table>
            </div>
        `;
    }

    return `
        <div class="voos-widget-container">
            <!-- Cabeçalho Institucional Fiel ao SITAER Petrobras -->
            <div class="sitaer-topo-oficial">
                <div class="sitaer-topo-logos">
                    <img src="imagens/sitaer_logo.png" alt="SITAER" class="sitaer-logo-heli" onerror="this.style.display='none';">
                    <div class="sitaer-marca-bloco">
                        <span class="sitaer-sigla">SITAER</span>
                        <span class="sitaer-subtitulo">Sistema Integrado do Transporte Aéreo</span>
                    </div>
                </div>
                <div class="sitaer-topo-direita">
                    <img src="imagens/logopetrobras.png" alt="Petrobras" class="sitaer-logo-petro">
                    <div class="sitaer-meta-linha">
                        <div class="sitaer-filtro-simulado">
                            <span class="sitaer-filtro-label">Plataforma:</span>
                            <span class="sitaer-filtro-valor">P-53</span>
                        </div>
                        <span class="voos-atualizacao">🔄 ${ultimaAtualizacao}</span>
                    </div>
                </div>
            </div>
            <div class="sitaer-faixa-titulo">
                <span>INFORMATIVO DE VOOS</span>
                <span class="sitaer-url-ref">Unidade Marítima P-53 • sitaer-infovoo.petrobras.com.br</span>
            </div>
            ${htmlConteudoVoos}
        </div>
    `;
}

function gerarHTMLFaixaVoosWide() {
    const dados = dadosVoosSitaer || {};
    const voos = Array.isArray(dados.voos) ? dados.voos : [];
    const ultimaAtualizacao = dados.ultima_atualizacao || "--/-- --:--";

    let cardsHTML = '';
    if (voos.length === 0) {
        cardsHTML = `
            <div class="voos-wide-vazio">
                <span>🚁</span>
                <span>Nenhum voo programado no momento para a P-53 no SITAP.</span>
            </div>
        `;
    } else {
        cardsHTML = voos.map(v => {
            const cls = obterClasseStatusVoo(v.status);
            const logoHTML = v.logo_empresa
                ? `<img src="${v.logo_empresa}" alt="Cia" onerror="this.style.display='none';">`
                : `<span style="font-size:1.2vw;">🚁</span>`;
            const obsHTML = v.observacao
                ? `<div class="voos-wide-obs" title="${v.observacao}">⚠️ ${v.observacao}</div>`
                : '';
            const aeroHTML = v.aeroporto
                ? `<span class="voos-wide-aero">• ${v.aeroporto}</span>`
                : '';
            const dec = v.previsao_decolagem && v.previsao_decolagem !== '--:--' ? v.previsao_decolagem : '--:--';
            const ret = v.previsao_retorno && v.previsao_retorno !== '--:--' ? v.previsao_retorno : '--:--';

            return `
                <div class="voos-wide-card ${cls}">
                    <div class="voos-wide-cia">
                        ${logoHTML}
                        ${v.modelo ? `<span class="voos-wide-modelo">${v.modelo}</span>` : ''}
                    </div>
                    <div class="voos-wide-info">
                        <div class="voos-wide-linha-topo">
                            <span class="voos-wide-num">Voo ${v.numero_voo || '---'}</span>
                            ${aeroHTML}
                        </div>
                        <div class="voos-wide-rota" title="${v.rota || 'P-53'}">${v.rota || 'P-53'}</div>
                        ${obsHTML}
                    </div>
                    <div class="voos-wide-horarios">
                        <span class="voos-wide-status-badge ${cls}">${v.status || 'Previsto'}</span>
                        <div class="voos-wide-horas-par">
                            <span><span class="voos-wide-hora-tag">DEC</span>${dec}</span>
                            <span><span class="voos-wide-hora-tag">RET</span>${ret}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    const classeQtd = voos.length >= 3 ? ' voos-wide-lista-compacta' : '';

    return `
        <div class="voos-wide-brand">
            <div class="voos-wide-brand-topo">
                <img src="imagens/sitaer_logo.png" alt="SITAP" class="voos-wide-logo" onerror="this.style.display='none';">
                <span class="voos-wide-titulo">PROGRAMAÇÃO<br>VOOS • P-53</span>
            </div>
            <span class="voos-wide-sub">SITAP • ${voos.length} voo(s)</span>
            <span class="voos-wide-atualizacao" title="Última atualização: ${ultimaAtualizacao}">🔄 ${ultimaAtualizacao}</span>
        </div>
        <div class="voos-wide-lista${classeQtd}">
            ${cardsHTML}
        </div>
    `;
}

let cobelAvisoVoosTicker = '';

function montarTextoTickerComVoos() {
    const base = CONFIG_GLOBAL.textos.rodapeTicker || '';
    if (!cobelAvisoVoosTicker) return base;
    return `${base} &nbsp;|&nbsp; ${cobelAvisoVoosTicker}`;
}

function todosVoosEncerradosAposHoras(voos, horasTolerancia = 2) {
    if (!Array.isArray(voos) || voos.length === 0) return false;
    let maiorMinuto = -1;
    for (const v of voos) {
        const s = (v.status || '').toLowerCase();
        const encerrado = s.includes('finalizado') || s.includes('corte') || s.includes('conclu') || s.includes('cancelado');
        if (!encerrado) return false;

        const horaRef = [v.previsao_retorno, v.horario_real, v.previsao_decolagem]
            .find(h => typeof h === 'string' && /^\d{1,2}:\d{2}/.test(h.trim()));
        if (horaRef) {
            const [hh, mm] = horaRef.trim().split(':').map(Number);
            const mins = hh * 60 + mm;
            if (mins > maiorMinuto) maiorMinuto = mins;
        }
    }
    if (maiorMinuto < 0) return false;
    const agora = new Date();
    const agoraMin = agora.getHours() * 60 + agora.getMinutes();
    return agoraMin >= (maiorMinuto + horasTolerancia * 60);
}

function atualizarSlideVoosNaTela() {
    const containers = document.querySelectorAll('.slide-voos-container');
    if (containers.length > 0) {
        const html = gerarHTMLSlideVoos();
        containers.forEach(el => {
            el.innerHTML = html;
        });
    }

    const faixaWide = document.getElementById('voos-wide-conteudo');
    if (faixaWide) {
        faixaWide.innerHTML = gerarHTMLFaixaVoosWide();
    }

    // Layout dinâmico: recolhe faixa de voos quando não houver voos ativos no dia
    // (0 voos no SITAP ou todos os voos do dia encerrados há mais de 2h)
    const dados = dadosVoosSitaer || {};
    const voos = Array.isArray(dados.voos) ? dados.voos : [];
    const todosEncerrados = todosVoosEncerradosAposHoras(voos, 2);
    const ocultarVoos = (voos.length === 0) || todosEncerrados;
    const umVooAtivo = !ocultarVoos && voos.length === 1;

    const grid = document.querySelector('.conteudo-grid');
    if (grid) {
        grid.classList.toggle('sem-voos', ocultarVoos);
        grid.classList.toggle('um-voo', umVooAtivo);
    }

    // Selo discreto no ticker do rodapé confirmando consulta ao SITAP
    if (voos.length === 0) {
        const horaAtu = dados.ultima_atualizacao ? ` (atualizado ${dados.ultima_atualizacao})` : '';
        cobelAvisoVoosTicker = `🚁 SITAP P-53: Sem voos programados hoje${horaAtu}`;
    } else if (todosEncerrados) {
        cobelAvisoVoosTicker = `🚁 SITAP P-53: Todos os voos programados de hoje já encerrados`;
    } else {
        cobelAvisoVoosTicker = '';
    }
    const tickerEl = document.getElementById('ticker-msg');
    if (tickerEl) {
        tickerEl.innerHTML = montarTextoTickerComVoos();
    }
}

function parsearDataHoraAtualizacaoBR(str) {
    if (!str || typeof str !== 'string') return 0;
    const limpo = str.replace(',', '').trim();
    const m = limpo.match(/(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/);
    if (!m) return 0;
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5])).getTime();
}

function parsearHTMLSitaerCliente(htmlTexto) {
    const voos = [];
    if (!htmlTexto || htmlTexto.includes("Não existem dados para exibição")) {
        return voos;
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlTexto, "text/html");
    const tabelas = doc.querySelectorAll("table.tableVoo");

    tabelas.forEach((tabela, idx) => {
        const getTxt = (sel) => {
            const el = tabela.querySelector(sel);
            return el ? el.textContent.replace(/\u00a0/g, " ").trim() : "";
        };

        const imgEl = tabela.querySelector("td.empresa img");
        let logoEmpresa = "";
        if (imgEl && imgEl.getAttribute("src")) {
            const src = imgEl.getAttribute("src");
            logoEmpresa = src.startsWith("http")
                ? src
                : `https://sitaer-infovoo.petrobras.com.br/${src.replace(/^\//, "")}`;
        }

        const numeroVoo = getTxt(".numeroVooDetalhe");
        const prefixo = getTxt(".prefixoAeronave");
        const modelo = getTxt(".modelo");
        const rota = getTxt(".rota");
        const status = getTxt(".newStatus");
        const horarioProgramado = getTxt(".dataHoraProgramacaoSAP");
        const previsaoDecolagem = getTxt(".previsaodecolagem");
        let horarioReal = getTxt(".newDecolagem");
        const previsaoRetorno = getTxt(".newPrevisaoretorno");
        const observacao = getTxt(".newObservacaoSemPax") || getTxt(".newObservacao");

        if (horarioReal === "00:00") horarioReal = "";

        if (numeroVoo || prefixo || rota || status) {
            voos.push({
                id: idx + 1,
                numero_voo: numeroVoo,
                prefixo: prefixo,
                modelo: modelo,
                rota: rota || "P-53",
                status: status || "Previsto",
                horario_programado: horarioProgramado || "",
                previsao_decolagem: previsaoDecolagem || "--:--",
                horario_real: horarioReal || "--:--",
                previsao_retorno: previsaoRetorno || "--:--",
                observacao: observacao,
                logo_empresa: logoEmpresa
            });
        }
    });

    return voos;
}

async function buscarDadosVoos() {
    // Consulta exclusivamente via GET (sem POST/PUT para nunca acionar bloqueio DLP na rede corporativa Petrobras)
    const owner = CONFIG_GLOBAL.github?.owner || 'cobelp53';
    const repo = CONFIG_GLOBAL.github?.repo || 'dashboard';
    const branch = CONFIG_GLOBAL.github?.branch || 'main';
    const urlAppsScriptVoos = CONFIG_GLOBAL.voos?.urlAppsScriptVoos || '';
    const ts = Date.now();

    const candidatos = [];

    // Candidato A: memória atual e localStorage
    if (dadosVoosSitaer && Array.isArray(dadosVoosSitaer.voos)) {
        candidatos.push(dadosVoosSitaer);
    }
    const cached = localStorage.getItem('cobel_voos_sitaer');
    if (cached) {
        try {
            const parsed = JSON.parse(cached);
            if (parsed && Array.isArray(parsed.voos)) candidatos.push(parsed);
        } catch (e) {}
    }

    // Candidato 0 (Prioridade em tempo real): Google Apps Script dedicado de Voos (nuvem Google -> SITAP -> JSON via GET)
    const promAppsScript = (urlAppsScriptVoos && urlAppsScriptVoos.startsWith('https://script.google.com/'))
        ? fetch(`${urlAppsScriptVoos}?_cb=${ts}`, { cache: 'no-store' })
            .then(r => r.ok ? r.json() : null)
            .then(d => (d && Array.isArray(d.voos) && d.ultima_atualizacao) ? d : null)
            .catch(() => null)
        : Promise.resolve(null);

    // Candidato B: ./voos_data.json local / GitHub Pages
    const promLocal = fetch(`./voos_data.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);

    // Candidato C: GitHub Contents API (tempo real, sem cache de CDN do GitHub Pages)
    const promApi = fetch(`https://api.github.com/repos/${owner}/${repo}/contents/voos_data.json?ref=${branch}&_cb=${ts}`, {
        headers: { 'Accept': 'application/vnd.github.v3+json' },
        cache: 'no-store'
    })
        .then(async r => {
            if (!r.ok) return null;
            const info = await r.json();
            if (!info || !info.content) return null;
            const jsonStr = decodeURIComponent(escape(atob(info.content.replace(/\s/g, ''))));
            return JSON.parse(jsonStr);
        })
        .catch(() => null);

    // Candidato D: GitHub Raw
    const promRaw = fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/voos_data.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);

    const resultados = await Promise.all([promAppsScript, promLocal, promApi, promRaw]);
    resultados.forEach(d => {
        if (d && Array.isArray(d.voos)) {
            candidatos.push(d);
        }
    });

    if (candidatos.length > 0) {
        candidatos.sort((a, b) => parsearDataHoraAtualizacaoBR(b.ultima_atualizacao) - parsearDataHoraAtualizacaoBR(a.ultima_atualizacao));
        dadosVoosSitaer = candidatos[0];
        localStorage.setItem('cobel_voos_sitaer', JSON.stringify(dadosVoosSitaer));
        atualizarSlideVoosNaTela();
        console.log(`Dados de voos P-53 sincronizados via GET (fonte: ${dadosVoosSitaer.fonte || 'SITAP'}, última atualização: ${dadosVoosSitaer.ultima_atualizacao}).`);
    }
}

// =========================================================================
// 📸 FAIXA DE FOTOS PASSANDO (GALERIA ALEATÓRIA — GOOGLE FOTOS / PASTA LOCAL)
// =========================================================================

let fotosGaleriaLista = [];
let usandoPastaLocalManual = false;

function embaralharArray(arr) {
    const copia = [...arr];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function renderizarFaixaFotos(listaUrls, origemTexto = '') {
    const track = document.getElementById('fotos-faixa-track');
    const statusEl = document.getElementById('status-galeria-fotos');
    if (!track) return;

    const fotosValidas = (listaUrls || []).filter(Boolean);
    if (fotosValidas.length === 0) {
        track.innerHTML = `<div style="color:#94a3b8; font-size:0.85vw; padding: 0 1vw;">Nenhuma foto carregada. Adicione fotos no álbum ou clique em 📁 Pasta Local.</div>`;
        if (statusEl) statusEl.textContent = "Sem fotos";
        return;
    }

    const embaralhadas = embaralharArray(fotosValidas);
    // Garante itens suficientes para preencher a TV 47" antes de duplicar para loop infinito suave
    let baseLoop = [...embaralhadas];
    while (baseLoop.length < 8) {
        baseLoop = baseLoop.concat(embaralhadas);
    }
    // Duplica exatamente 2x para animação CSS contínua (0% -> -50%)
    const listaDuplicada = [...baseLoop, ...baseLoop];

    const segPorFoto = Math.max(3, Number(CONFIG_GLOBAL.galeria?.segundosPorFoto) || 12);
    const duracaoSeg = Math.max(40, Math.round(baseLoop.length * segPorFoto));
    track.style.setProperty('--fotos-duracao', `${duracaoSeg}s`);

    track.innerHTML = listaDuplicada.map((url, idx) => `
        <div class="foto-faixa-card">
            <img src="${url}" alt="Foto COBEL P-53 ${idx + 1}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none';">
        </div>
    `).join('');

    if (statusEl) {
        statusEl.textContent = origemTexto
            ? `${fotosValidas.length} fotos • ${origemTexto}`
            : `${fotosValidas.length} fotos em modo aleatório`;
    }

    const btnGoogleFotos = document.getElementById('btn-abrir-google-fotos');
    if (btnGoogleFotos && CONFIG_GLOBAL.galeria?.albumGoogleFotos) {
        btnGoogleFotos.href = CONFIG_GLOBAL.galeria.albumGoogleFotos;
    }
    const btnGoogleFotosPc = document.getElementById('btn-abrir-google-fotos-pc');
    if (btnGoogleFotosPc && CONFIG_GLOBAL.galeria?.albumGoogleFotos) {
        btnGoogleFotosPc.href = CONFIG_GLOBAL.galeria.albumGoogleFotos;
    }

    const btnVoltar = document.getElementById('btn-voltar-interacao');
    if (btnVoltar && CONFIG_GLOBAL.votacao?.urlBoasVindas) {
        btnVoltar.href = CONFIG_GLOBAL.votacao.urlBoasVindas;
    }

    iniciarAutoScrollFotosMobile();
}

let fotosMobileRafId = null;
let fotosMobilePausado = false;
let fotosMobileTimerRetomar = null;
let fotosMobileEventosLigados = false;

function iniciarAutoScrollFotosMobile() {
    if (fotosMobileRafId) {
        cancelAnimationFrame(fotosMobileRafId);
        fotosMobileRafId = null;
    }

    const viewport = document.getElementById('fotos-faixa-viewport');
    const track = document.getElementById('fotos-faixa-track');
    if (!viewport || !track) return;

    if (!fotosMobileEventosLigados) {
        fotosMobileEventosLigados = true;
        const pausarPorToque = () => {
            fotosMobilePausado = true;
            if (fotosMobileTimerRetomar) clearTimeout(fotosMobileTimerRetomar);
        };
        const retomarAposToque = () => {
            if (fotosMobileTimerRetomar) clearTimeout(fotosMobileTimerRetomar);
            fotosMobileTimerRetomar = setTimeout(() => {
                fotosMobilePausado = false;
            }, 2000);
        };
        viewport.addEventListener('touchstart', pausarPorToque, { passive: true });
        viewport.addEventListener('touchend', retomarAposToque, { passive: true });
        viewport.addEventListener('touchcancel', retomarAposToque, { passive: true });
        viewport.addEventListener('pointerdown', pausarPorToque, { passive: true });
        viewport.addEventListener('pointerup', retomarAposToque, { passive: true });
    }

    let ultimoTs = 0;
    let acumuladorPx = 0;

    function animarPasso(ts) {
        if (!ultimoTs) ultimoTs = ts;
        const dtSeg = Math.min(0.1, (ts - ultimoTs) / 1000);
        ultimoTs = ts;

        if (window.innerWidth <= 768 && !fotosMobilePausado) {
            const segPorFoto = Math.max(3, Number(CONFIG_GLOBAL.galeria?.segundosPorFoto) || 12);
            // Cada card no mobile tem ~245px (235px + 10px gap)
            const pxPorSegundo = 245 / segPorFoto;
            acumuladorPx += pxPorSegundo * dtSeg;
            if (acumuladorPx >= 1) {
                const avanco = Math.floor(acumuladorPx);
                acumuladorPx -= avanco;
                viewport.scrollLeft += avanco;

                const metade = track.scrollWidth / 2;
                if (metade > 0 && viewport.scrollLeft >= metade) {
                    viewport.scrollLeft -= metade;
                }
            }
        }
        fotosMobileRafId = requestAnimationFrame(animarPasso);
    }

    fotosMobileRafId = requestAnimationFrame(animarPasso);
}

function carregarFotosDePastaLocal(inputEl) {
    const files = Array.from(inputEl.files || []).filter(f => f.type && f.type.startsWith('image/'));
    if (files.length === 0) return;

    usandoPastaLocalManual = true;
    const urls = files.map(f => URL.createObjectURL(f));
    const nomePasta = files[0].webkitRelativePath ? files[0].webkitRelativePath.split('/')[0] : 'Pasta Local';
    renderizarFaixaFotos(urls, `📁 ${nomePasta}`);
    console.log(`Galeria atualizada com ${urls.length} foto(s) da pasta local "${nomePasta}".`);
}

async function buscarFotosGaleria() {
    if (usandoPastaLocalManual) return;

    const owner = CONFIG_GLOBAL.github?.owner || 'cobelp53';
    const repo = CONFIG_GLOBAL.github?.repo || 'dashboard';
    const branch = CONFIG_GLOBAL.github?.branch || 'main';
    const ts = Date.now();

    const promLocal = fetch(`./fotos_galeria.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);
    const promRaw = fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/fotos_galeria.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);

    const [localData, rawData] = await Promise.all([promLocal, promRaw]);
    const candidatos = [localData, rawData].filter(d => d && Array.isArray(d.fotos) && d.fotos.length > 0);

    if (candidatos.length > 0) {
        candidatos.sort((a, b) => parsearDataHoraAtualizacaoBR(b.ultima_atualizacao) - parsearDataHoraAtualizacaoBR(a.ultima_atualizacao));
        const escolhido = candidatos[0];
        fotosGaleriaLista = escolhido.fotos;
        if (Array.isArray(escolhido.videos)) {
            registrarVideosGoogleFotos(escolhido.videos);
        }
        localStorage.setItem('cobel_fotos_galeria', JSON.stringify(escolhido));
        renderizarFaixaFotos(fotosGaleriaLista, escolhido.ultima_atualizacao ? `🔄 ${escolhido.ultima_atualizacao}` : 'Álbum COBEL');
        console.log(`Galeria sincronizada via GET (${fotosGaleriaLista.length} fotos, ${(escolhido.videos || []).length} vídeos).`);
        return;
    }

    // Fallback: cache localStorage ou imagens já existentes da pasta imagens/
    const cached = localStorage.getItem('cobel_fotos_galeria');
    if (cached) {
        try {
            const parsed = JSON.parse(cached);
            if (parsed && Array.isArray(parsed.fotos) && parsed.fotos.length > 0) {
                fotosGaleriaLista = parsed.fotos;
                if (Array.isArray(parsed.videos)) {
                    registrarVideosGoogleFotos(parsed.videos);
                }
                renderizarFaixaFotos(fotosGaleriaLista, 'Cache local');
                return;
            }
        } catch (e) {}
    }

    const fallbackLocal = [
        "imagens/helipontoaerea.jpg",
        "imagens/plataformadefrentedia.jpg",
        "imagens/paltaformanoite1.jpeg",
        "imagens/salajogos6.jpg",
        "imagens/quadra.JPG",
        "imagens/pipoqueiramontagem.JPG",
        "imagens/buzinadeproa.jpg"
    ];
    renderizarFaixaFotos(fallbackLocal, 'Acervo P-53');
}

// =========================================================================
// 🎬 VITRINE DE FILMES EM VOTAÇÃO (PÔSTERES AUTOMÁTICOS VIA GET)
// =========================================================================

let filmesVotacaoLista = [];
let rankingVotosFilmesGlobal = [];
let filmesMobileRafId = null;
let filmesMobilePausado = false;
let filmesMobileTimerRetomar = null;
let filmesMobileEventosLigados = false;

function obterBadgeRankingFilme(nomeFilme) {
    if (!nomeFilme || !Array.isArray(rankingVotosFilmesGlobal) || rankingVotosFilmesGlobal.length === 0) return '';
    const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
    const alvo = norm(nomeFilme);
    const idx = rankingVotosFilmesGlobal.findIndex(([titulo]) => norm(titulo) === alvo);
    if (idx === -1) return { texto: '', isLider: false };
    const pos = idx + 1;
    const votos = rankingVotosFilmesGlobal[idx][1];
    if (pos === 1) {
        return { texto: `🏆 1º LUGAR (${votos})`, isLider: true };
    }
    const medalha = pos === 2 ? '🥈 ' : pos === 3 ? '🥉 ' : '';
    return { texto: `${medalha}${pos}º (${votos})`, isLider: false };
}

function renderizarFaixaFilmes(listaFilmes) {
    const track = document.getElementById('filmes-faixa-track');
    const statusEl = document.getElementById('status-filmes-votacao');
    if (!track) return;

    const validos = (listaFilmes || []).filter(f => f && f.nome);
    if (validos.length === 0) {
        track.innerHTML = `<div style="color:#fca5a5; font-size:0.75vw; padding: 0 0.5vw;">Aguardando filmes da votação...</div>`;
        return;
    }

    let baseLoop = [...validos];
    while (baseLoop.length < 4) {
        baseLoop = baseLoop.concat(validos);
    }
    const duplicada = [...baseLoop, ...baseLoop];

    const duracaoSeg = Math.max(28, Math.round(baseLoop.length * 6));
    track.style.setProperty('--filmes-duracao', `${duracaoSeg}s`);

    const btnVotarFilmes = document.getElementById('btn-votar-filmes-faixa');
    if (btnVotarFilmes && CONFIG_GLOBAL.votacao?.urlInteracaoForm) {
        btnVotarFilmes.href = CONFIG_GLOBAL.votacao.urlInteracaoForm;
    }

    track.innerHTML = duplicada.map(f => {
        const rankInfo = obterBadgeRankingFilme(f.nome);
        const badgeTexto = typeof rankInfo === 'object' ? rankInfo.texto : rankInfo;
        const isLider = typeof rankInfo === 'object' && rankInfo.isLider;
        const badgeHTML = badgeTexto ? `<span class="filme-poster-badge">${badgeTexto}</span>` : '';
        const termoTrailer = `${f.titulo_original || f.nome}${f.ano ? ' ' + f.ano : ''} official trailer`;
        const urlTrailer = f.trailer || `https://www.youtube.com/results?search_query=${encodeURIComponent(termoTrailer)}`;
        const nomeEsc = String(f.nome || '').replace(/"/g, '&quot;');
        const imgHTML = f.poster
            ? `<img src="${f.poster}" alt="${nomeEsc}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
               <div class="filme-poster-fallback" style="display:none;"><span>🎬</span><span>${f.nome}</span></div>`
            : `<div class="filme-poster-fallback"><span>🎬</span><span>${f.nome}</span></div>`;

        return `
            <a class="filme-poster-card${isLider ? ' filme-lider' : ''}" href="${urlTrailer}" target="_blank" rel="noopener noreferrer" title="▶ Clique para ver o trailer de ${nomeEsc} no YouTube">
                ${badgeHTML}
                ${imgHTML}
                <span class="filme-poster-trailer-pill">▶ Trailer</span>
                <div class="filme-poster-legenda">${f.nome}</div>
            </a>
        `;
    }).join('');

    if (statusEl) {
        statusEl.textContent = `${validos.length} opções`;
    }

    iniciarAutoScrollFilmesMobile();
}

function iniciarAutoScrollFilmesMobile() {
    if (filmesMobileRafId) {
        cancelAnimationFrame(filmesMobileRafId);
        filmesMobileRafId = null;
    }

    const viewport = document.getElementById('filmes-faixa-viewport');
    const track = document.getElementById('filmes-faixa-track');
    if (!viewport || !track) return;

    if (!filmesMobileEventosLigados) {
        filmesMobileEventosLigados = true;
        const pausar = () => {
            filmesMobilePausado = true;
            if (filmesMobileTimerRetomar) clearTimeout(filmesMobileTimerRetomar);
        };
        const retomar = () => {
            if (filmesMobileTimerRetomar) clearTimeout(filmesMobileTimerRetomar);
            filmesMobileTimerRetomar = setTimeout(() => { filmesMobilePausado = false; }, 2000);
        };
        viewport.addEventListener('touchstart', pausar, { passive: true });
        viewport.addEventListener('touchend', retomar, { passive: true });
        viewport.addEventListener('touchcancel', retomar, { passive: true });
        viewport.addEventListener('pointerdown', pausar, { passive: true });
        viewport.addEventListener('pointerup', retomar, { passive: true });
    }

    let ultimoTs = 0;
    let acumuladorPx = 0;
    let inicializadoDir = false;
    function animar(ts) {
        if (!ultimoTs) ultimoTs = ts;
        const dtSeg = Math.min(0.1, (ts - ultimoTs) / 1000);
        ultimoTs = ts;

        if (window.innerWidth <= 768 && !filmesMobilePausado) {
            const metade = track.scrollWidth / 2;
            if (!inicializadoDir && metade > 0) {
                viewport.scrollLeft = metade;
                inicializadoDir = true;
            }
            const pxPorSegundo = 26;
            acumuladorPx += pxPorSegundo * dtSeg;
            if (acumuladorPx >= 1) {
                const avanco = Math.floor(acumuladorPx);
                acumuladorPx -= avanco;
                viewport.scrollLeft -= avanco;
                if (metade > 0 && viewport.scrollLeft <= 0) {
                    viewport.scrollLeft += metade;
                }
            }
        }
        filmesMobileRafId = requestAnimationFrame(animar);
    }
    filmesMobileRafId = requestAnimationFrame(animar);
}

async function buscarFilmesVotacao() {
    const owner = CONFIG_GLOBAL.github?.owner || 'cobelp53';
    const repo = CONFIG_GLOBAL.github?.repo || 'dashboard';
    const branch = CONFIG_GLOBAL.github?.branch || 'main';
    const ts = Date.now();

    const promLocal = fetch(`./filmes_votacao.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);
    const promRaw = fetch(`https://raw.githubusercontent.com/${owner}/${repo}/${branch}/filmes_votacao.json?v=${ts}`, { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .catch(() => null);

    const [localData, rawData] = await Promise.all([promLocal, promRaw]);
    const candidatos = [localData, rawData].filter(d => d && Array.isArray(d.filmes) && d.filmes.length > 0);

    if (candidatos.length > 0) {
        candidatos.sort((a, b) => parsearDataHoraAtualizacaoBR(b.ultima_atualizacao) - parsearDataHoraAtualizacaoBR(a.ultima_atualizacao));
        filmesVotacaoLista = candidatos[0].filmes;
        localStorage.setItem('cobel_filmes_votacao', JSON.stringify(candidatos[0]));
        renderizarFaixaFilmes(filmesVotacaoLista);
        console.log(`Filmes em votação sincronizados via GET (${filmesVotacaoLista.length} filmes).`);
        return;
    }

    const cached = localStorage.getItem('cobel_filmes_votacao');
    if (cached) {
        try {
            const parsed = JSON.parse(cached);
            if (parsed && Array.isArray(parsed.filmes) && parsed.filmes.length > 0) {
                filmesVotacaoLista = parsed.filmes;
                renderizarFaixaFilmes(filmesVotacaoLista);
            }
        } catch (e) {}
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    // 0. Carrega a configuração dinâmica externa (rápido, mesmo host)
    await carregarConfiguracao();

    // 1. Renderiza IMEDIATAMENTE toda a interface, programação e carrosséis
    // (não bloqueia a tela esperando APIs externas como Google Apps Script ou ESPN)
    inicializarTextosInterface();
    { const _tr = resolverTemaAtivoDashboard(); aplicarTemaEventoDashboard(_tr.tema, _tr.intensidade); }
    atualizarDataHora();
    setInterval(atualizarDataHora, CONFIG_GLOBAL.sistemas.frequenciaRelogioMs);

    renderizarProgramacao();
    renderizarCarrossel();
    renderizarCarrossel2();
    atualizarSlideVoosNaTela();
    gerarQRCodes();

    adaptarLinkVotacaoMobile();
    window.addEventListener('resize', adaptarLinkVotacaoMobile);
    window.addEventListener('resize', () => requestAnimationFrame(ajustarFontesProgramacaoBordo));

    iniciarCarrossel();
    iniciarCarrossel2();
    setInterval(destacarEventoAtual, CONFIG_GLOBAL.sistemas.frequenciaDestaqueProgramacaoMs);

    // Loop de verificação dos banners agendados do carrossel (a cada 30 segundos)
    setInterval(verificarDestaquesAgendados, 30000);

    // 2. Carrega todos os dados externos em paralelo (sem travar a tela em branco)
    buscarPrevisaoHorizontal();
    setInterval(buscarPrevisaoHorizontal, CONFIG_GLOBAL.clima.frequenciaAtualizacaoMs);

    carregarGraficoVotacao();
    setInterval(carregarGraficoVotacao, CONFIG_GLOBAL.votacao.frequenciaAtualizacaoMs);

    buscarDadosVoos();
    setInterval(buscarDadosVoos, 300000);

    buscarDadosBrasileirao();
    setInterval(buscarDadosBrasileirao, 300000);

    buscarFotosGaleria();
    setInterval(buscarFotosGaleria, 600000);

    buscarFilmesVotacao();
    setInterval(buscarFilmesVotacao, 600000);

    buscarDadosCopa();
    setInterval(buscarDadosCopa, 900000);

    // 2.1 Status ao vivo da Fila do Refeitório (somente GET + fallback local de teste)
    atualizarStatusFilaRefeitorio();
    const freqFilaMs = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila && CONFIG_GLOBAL.fila.frequenciaAtualizacaoMs) || FILA_REFEITORIO_PADRAO.frequenciaAtualizacaoMs;
    setInterval(atualizarStatusFilaRefeitorio, freqFilaMs);
    window.addEventListener('storage', (ev) => {
        if (ev.key === 'cobel_fila_local_teste') {
            atualizarStatusFilaRefeitorio();
        }
    });

    // 2.2 Se este PC estiver configurado como sensor automático da fila, inicia webcam/IA em background
    if (localStorage.getItem('cobel_fila_sensor_auto_pc') === 'true') {
        setTimeout(() => cobelIniciarSensorFilaLocal(true), 2500);
    }

    // 3. Inicia o verificador automático de código (versão) e config.json (banners/textos)
    iniciarVerificadorAtualizacoes();

    // 4. Reinicialização preventiva de 4 horas
    setTimeout(() => {
        if (!painelAdminEstaAberto() && podeRecarregarComSeguranca()) {
            window.location.reload();
        }
    }, CONFIG_GLOBAL.sistemas.frequenciaReloadCompletoMs);
});

// Redundância segura caso algum recurso dispare apenas no load
window.addEventListener('load', () => {
    iniciarVerificadorAtualizacoes();
    ajustarFontesProgramacaoBordo();
});

// =========================================================================
// 🍽️ STATUS AO VIVO DA FILA DO REFEITÓRIO (SOMENTE GET — COMPATÍVEL COM DLP)
// =========================================================================
function formatarTextoFilaDashboard(qtd, maxLimite = 10) {
    const limite = Math.max(5, Number(maxLimite) || 10);
    if (qtd > limite) return { texto: `Acima de ${limite} pessoas na fila`, nivel: 'lotada' };
    if (qtd <= 0) return { texto: 'Sem fila no momento', nivel: 'livre' };
    if (qtd === 1) return { texto: '1 pessoa na fila', nivel: 'livre' };

    const proporcao = qtd / limite;
    if (proporcao <= 0.35) return { texto: `${qtd} pessoas na fila`, nivel: 'livre' };
    if (proporcao <= 0.70) return { texto: `${qtd} pessoas na fila`, nivel: 'moderada' };
    return { texto: `${qtd} pessoas na fila`, nivel: 'alta' };
}

function formatarTempoRelativoFila(idadeSegundos) {
    if (idadeSegundos < 45) return 'Atualizado agora';
    const min = Math.round(idadeSegundos / 60);
    return min === 1 ? 'Atualizado há 1 min' : `Atualizado há ${min} min`;
}

function renderizarBadgeFilaRefeitorio(dados) {
    const badge = document.getElementById('fila-refeitorio-badge');
    const textoEl = document.getElementById('fila-refeitorio-texto');
    const qtdEl = document.getElementById('fila-refeitorio-qtd');
    const statusEl = document.getElementById('fila-refeitorio-status');
    const tempoEl = document.getElementById('fila-refeitorio-tempo');
    const bargraphEl = document.getElementById('fila-bargraph');
    if (!badge || !textoEl || !tempoEl) return;

    const limiteSeg = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila && CONFIG_GLOBAL.fila.validadeMaximaSegundos) || 600;
    if (!dados || typeof dados.count !== 'number' || !dados.updatedAt) {
        badge.style.display = 'none';
        return;
    }

    const idadeSegundos = typeof dados.idadeSegundos === 'number'
        ? dados.idadeSegundos
        : Math.max(0, Math.floor((Date.now() - dados.updatedAt) / 1000));

    if (idadeSegundos > limiteSeg) {
        badge.style.display = 'none';
        return;
    }

    const limiteConfig = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila && Number(CONFIG_GLOBAL.fila.limiteMaximo)) || 0;
    const maxLimite = Math.max(5, limiteConfig || Number(dados.maxLimite) || 10);
    const acimaDoLimite = dados.count > maxLimite || (Boolean(dados.acimaDoLimite || dados.acimaDe10) && !limiteConfig);
    const qtdExibida = acimaDoLimite ? (maxLimite + 1) : Math.max(0, Math.round(dados.count));
    const info = formatarTextoFilaDashboard(qtdExibida, maxLimite);
    const nivel = dados.nivel || info.nivel;

    badge.className = `fila-refeitorio-badge nivel-${nivel}`;
    textoEl.textContent = '🍽️ Fila do Refeitório';
    if (qtdEl) {
        qtdEl.textContent = acimaDoLimite ? `${maxLimite}+` : String(qtdExibida);
    }
    if (statusEl) {
        statusEl.textContent = acimaDoLimite ? `Acima de ${maxLimite} pessoas` : info.texto;
    }
    tempoEl.textContent = formatarTempoRelativoFila(idadeSegundos);

    // Atualiza os 10 segmentos do bargraph horizontal proporcionalmente ao limite máximo
    if (bargraphEl) {
        const segs = bargraphEl.querySelectorAll('.fila-bar-seg');
        const segsAtivos = acimaDoLimite
            ? 10
            : (qtdExibida <= 0 ? 0 : Math.min(10, Math.max(1, Math.round((qtdExibida / maxLimite) * 10))));
        segs.forEach((seg, idx) => {
            seg.className = 'fila-bar-seg';
            const pos = idx + 1;
            if (acimaDoLimite) {
                seg.classList.add('ativo-lotada');
            } else if (pos <= segsAtivos) {
                seg.classList.add(`ativo-${pos}`);
            }
        });
    }

    badge.style.display = 'flex';
}

// =========================================================================
// 📷 SENSOR LOCAL DA WEBCAM INTEGRADO AO PAINEL ADMIN (AUTO-START NESTE PC)
// =========================================================================
const COBEL_SENSOR_KEYS = {
    autoPc: 'cobel_fila_sensor_auto_pc',
    modelo: 'cobel_fila_sensor_modelo',
    modeloMigradoV2: 'cobel_fila_sensor_modelo_v2_migrated',
    conf: 'cobel_fila_sensor_conf',
    cameraId: 'cobel_fila_sensor_camera_id',
    inicio: 'cobel_fila_sensor_inicio',
    maxLimite: 'cobel_fila_sensor_max'
};

const COBEL_MEDIAPIPE_FACE_CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/face_detection@0.4.1646425229';

let cobelSensorEstado = {
    ativo: false,
    carregandoScripts: null,
    carregandoFaceScript: null,
    modeloIA: null,
    modeloBase: null,
    detectorRosto: null,
    detectorRostoConf: null,
    detectorRostoResolver: null,
    modoAtual: 'face_full',
    cropCanvas: null,
    stream: null,
    timerDeteccao: null,
    timerEnvio: null,
    detectando: false,
    historico: [],
    ultimaSuavizada: 0,
    ultimaInstantanea: 0
};

function cobelObterModeloSensorSalvo() {
    if (!localStorage.getItem(COBEL_SENSOR_KEYS.modeloMigradoV2)) {
        localStorage.setItem(COBEL_SENSOR_KEYS.modelo, 'face_full');
        localStorage.setItem(COBEL_SENSOR_KEYS.conf, '35');
        localStorage.setItem(COBEL_SENSOR_KEYS.modeloMigradoV2, 'true');
    }
    return localStorage.getItem(COBEL_SENSOR_KEYS.modelo) || 'face_full';
}

function cobelSetDiagSensor(id, texto) {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
}

function cobelCarregarScriptDinamico(src) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = resolve;
        s.onerror = () => reject(new Error(`Falha ao carregar ${src}`));
        document.head.appendChild(s);
    });
}

async function cobelGarantirBibliotecasIA() {
    if (typeof tf !== 'undefined' && typeof cocoSsd !== 'undefined') {
        return;
    }
    if (!cobelSensorEstado.carregandoScripts) {
        cobelSetDiagSensor('admin-diag-tfjs', 'Baixando TF.js...');
        cobelSensorEstado.carregandoScripts = (async () => {
            await cobelCarregarScriptDinamico('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js');
            await cobelCarregarScriptDinamico('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
        })();
    }
    await cobelSensorEstado.carregandoScripts;
}

async function cobelGarantirBibliotecaRosto() {
    if (typeof FaceDetection !== 'undefined') {
        return;
    }
    if (!cobelSensorEstado.carregandoFaceScript) {
        cobelSetDiagSensor('admin-diag-tfjs', 'Baixando MediaPipe...');
        cobelSensorEstado.carregandoFaceScript = cobelCarregarScriptDinamico(`${COBEL_MEDIAPIPE_FACE_CDN}/face_detection.js`);
    }
    await cobelSensorEstado.carregandoFaceScript;
}

async function cobelGarantirDetectorRosto(limiar) {
    await cobelGarantirBibliotecaRosto();
    if (!cobelSensorEstado.detectorRosto) {
        cobelSetDiagSensor('admin-diag-modelo', 'Carregando Rostos...');
        const fd = new FaceDetection({
            locateFile: (file) => `${COBEL_MEDIAPIPE_FACE_CDN}/${file}`
        });
        fd.onResults((results) => {
            if (typeof cobelSensorEstado.detectorRostoResolver === 'function') {
                const fn = cobelSensorEstado.detectorRostoResolver;
                cobelSensorEstado.detectorRostoResolver = null;
                fn(results);
            }
        });
        cobelSensorEstado.detectorRosto = fd;
        cobelSensorEstado.detectorRostoConf = null;
    }
    const confMediaPipe = Math.max(0.12, Math.min(0.85, Number(limiar) || 0.35));
    if (cobelSensorEstado.detectorRostoConf !== confMediaPipe) {
        cobelSensorEstado.detectorRosto.setOptions({
            model: 'full',
            minDetectionConfidence: confMediaPipe
        });
        cobelSensorEstado.detectorRostoConf = confMediaPipe;
    }
    return cobelSensorEstado.detectorRosto;
}

async function cobelGarantirModeloModoAtual(modo, limiar) {
    cobelSensorEstado.modoAtual = modo;
    if (modo === 'face_full') {
        await cobelGarantirDetectorRosto(limiar);
        cobelSetDiagSensor('admin-diag-tfjs', 'MediaPipe OK');
        cobelSetDiagSensor('admin-diag-modelo', 'Rostos (Longo Alcance)');
        return;
    }
    if (modo === 'face_hibrido') {
        await cobelGarantirDetectorRosto(limiar);
        await cobelGarantirBibliotecasIA();
        if (!cobelSensorEstado.modeloIA || cobelSensorEstado.modeloBase !== 'lite_mobilenet_v2') {
            cobelSetDiagSensor('admin-diag-modelo', 'Carregando Híbrido...');
            cobelSensorEstado.modeloIA = await cocoSsd.load({ base: 'lite_mobilenet_v2' });
            cobelSensorEstado.modeloBase = 'lite_mobilenet_v2';
        }
        cobelSetDiagSensor('admin-diag-tfjs', 'MediaPipe + TF.js');
        cobelSetDiagSensor('admin-diag-modelo', 'Híbrido (Rostos+Corpo)');
        return;
    }
    // Modos legados de corpo inteiro (COCO-SSD)
    await cobelGarantirBibliotecasIA();
    const base = (modo === 'mobilenet_v2') ? 'mobilenet_v2' : 'lite_mobilenet_v2';
    if (!cobelSensorEstado.modeloIA || cobelSensorEstado.modeloBase !== base) {
        cobelSetDiagSensor('admin-diag-modelo', 'Carregando...');
        cobelSensorEstado.modeloIA = await cocoSsd.load({ base });
        cobelSensorEstado.modeloBase = base;
    }
    cobelSetDiagSensor('admin-diag-tfjs', typeof tf !== 'undefined' ? `TF.js ${tf.version.tfjs}` : 'OK');
    cobelSetDiagSensor('admin-diag-modelo', `Corpo (${base})`);
}

function cobelEnviarFrameMediaPipeRosto(imageEl) {
    return new Promise((resolve) => {
        if (!cobelSensorEstado.detectorRosto) {
            resolve({ detections: [] });
            return;
        }
        let finalizado = false;
        const timeoutId = setTimeout(() => {
            if (!finalizado) {
                finalizado = true;
                cobelSensorEstado.detectorRostoResolver = null;
                resolve({ detections: [] });
            }
        }, 4000);

        cobelSensorEstado.detectorRostoResolver = (res) => {
            if (!finalizado) {
                finalizado = true;
                clearTimeout(timeoutId);
                resolve(res || { detections: [] });
            }
        };

        Promise.resolve(cobelSensorEstado.detectorRosto.send({ image: imageEl })).catch(() => {
            if (!finalizado) {
                finalizado = true;
                clearTimeout(timeoutId);
                cobelSensorEstado.detectorRostoResolver = null;
                resolve({ detections: [] });
            }
        });
    });
}

function cobelCalcularIoU(a, b) {
    const x1 = Math.max(a[0], b[0]);
    const y1 = Math.max(a[1], b[1]);
    const x2 = Math.min(a[0] + a[2], b[0] + b[2]);
    const y2 = Math.min(a[1] + a[3], b[1] + b[3]);
    const interW = Math.max(0, x2 - x1);
    const interH = Math.max(0, y2 - y1);
    const inter = interW * interH;
    if (inter <= 0) return 0;
    const areaA = a[2] * a[3];
    const areaB = b[2] * b[3];
    return inter / Math.max(1, areaA + areaB - inter);
}

function cobelAplicarNmsCaixas(itens, iouLimite = 0.35) {
    const ordenados = [...itens].sort((a, b) => (b.score || 0) - (a.score || 0));
    const mantidos = [];
    for (const item of ordenados) {
        const [x, y, w, h] = item.bbox;
        const cx = x + w / 2;
        const cy = y + h / 2;
        const duplicado = mantidos.some((m) => {
            if (cobelCalcularIoU(item.bbox, m.bbox) >= iouLimite) return true;
            const [mx, my, mw, mh] = m.bbox;
            const mcx = mx + mw / 2;
            const mcy = my + mh / 2;
            const dist = Math.hypot(cx - mcx, cy - mcy);
            const ref = Math.min((w + mw) / 2, (h + mh) / 2);
            return dist < ref * 0.45;
        });
        if (!duplicado) mantidos.push(item);
    }
    return mantidos;
}

async function cobelDetectarRostosEmTiles(videoEl, limiar) {
    const vw = videoEl.videoWidth || 640;
    const vh = videoEl.videoHeight || 360;
    if (!cobelSensorEstado.cropCanvas) {
        cobelSensorEstado.cropCanvas = document.createElement('canvas');
    }
    const cropCanvas = cobelSensorEstado.cropCanvas;
    const cropCtx = cropCanvas.getContext('2d', { willReadFrequently: false });

    // Frame inteiro (rostos próximos) + grade 2x2 com sobreposição (dobra a resolução de rostos distantes na fila)
    const tiles = [
        { rx: 0, ry: 0, rw: 1, rh: 1 },
        { rx: 0, ry: 0, rw: 0.58, rh: 0.58 },
        { rx: 0.42, ry: 0, rw: 0.58, rh: 0.58 },
        { rx: 0, ry: 0.42, rw: 0.58, rh: 0.58 },
        { rx: 0.42, ry: 0.42, rw: 0.58, rh: 0.58 }
    ];

    const brutos = [];
    for (const tile of tiles) {
        const sx = Math.round(tile.rx * vw);
        const sy = Math.round(tile.ry * vh);
        const sw = Math.max(32, Math.round(tile.rw * vw));
        const sh = Math.max(32, Math.round(tile.rh * vh));

        const escala = sw > 640 ? (640 / sw) : 1;
        cropCanvas.width = Math.max(32, Math.round(sw * escala));
        cropCanvas.height = Math.max(32, Math.round(sh * escala));
        cropCtx.drawImage(videoEl, sx, sy, sw, sh, 0, 0, cropCanvas.width, cropCanvas.height);

        const res = await cobelEnviarFrameMediaPipeRosto(cropCanvas);
        const dets = (res && Array.isArray(res.detections)) ? res.detections : [];
        for (const det of dets) {
            const score = Array.isArray(det.score)
                ? Number(det.score[0])
                : (typeof det.score === 'number' ? det.score : limiar);
            if (isNaN(score) || score < limiar) continue;

            const bb = det.boundingBox;
            if (!bb || !bb.width || !bb.height) continue;
            const bw = bb.width;
            const bh = bb.height;
            const bx = (typeof bb.xMin === 'number')
                ? bb.xMin
                : (typeof bb.xmin === 'number' ? bb.xmin : (bb.xCenter - bw / 2));
            const by = (typeof bb.yMin === 'number')
                ? bb.yMin
                : (typeof bb.ymin === 'number' ? bb.ymin : (bb.yCenter - bh / 2));

            const x = Math.max(0, sx + bx * sw);
            const y = Math.max(0, sy + by * sh);
            const w = bw * sw;
            const h = bh * sh;
            if (w < 8 || h < 8 || w > vw * 0.75 || h > vh * 0.75) continue;

            brutos.push({ bbox: [x, y, w, h], score, tipo: 'rosto' });
        }
    }

    return cobelAplicarNmsCaixas(brutos, 0.35);
}

function cobelObterLimitesSensorLocal() {
    const cfgFila = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila) || FILA_REFEITORIO_PADRAO;
    const inicioRaw = parseInt(cfgFila.inicioContagem !== undefined ? cfgFila.inicioContagem : FILA_REFEITORIO_PADRAO.inicioContagem, 10);
    const maxRaw = parseInt(cfgFila.limiteMaximo !== undefined ? cfgFila.limiteMaximo : FILA_REFEITORIO_PADRAO.limiteMaximo, 10);
    const inicio = isNaN(inicioRaw) ? 0 : Math.max(0, Math.min(30, inicioRaw));
    const maxLimite = isNaN(maxRaw) ? 10 : Math.max(Math.max(5, inicio + 1), Math.min(40, maxRaw));
    return { inicio, maxLimite };
}

function cobelCalcularContagemAjustada(qtdCamera) {
    const { inicio, maxLimite } = cobelObterLimitesSensorLocal();
    if (qtdCamera <= 0) {
        return { total: 0, acimaDoLimite: false, inicio, maxLimite };
    }
    const total = inicio > 0 ? (inicio + (qtdCamera - 1)) : qtdCamera;
    return { total, acimaDoLimite: total > maxLimite, inicio, maxLimite };
}

function cobelAtualizarPreviewRegraSensor() {
    const prevEl = document.getElementById('admin-sensor-regra-preview');
    if (!prevEl) return;
    const { inicio, maxLimite } = cobelObterLimitesSensorLocal();
    const primeiroValor = inicio > 0 ? inicio : 1;
    const labelPrimeiro = primeiroValor === 1 ? '1 pessoa' : `${primeiroValor} pessoas`;
    prevEl.textContent = `0 na câmera = Sem fila • 1 na câmera = ${labelPrimeiro} • acima de ${maxLimite} = ${maxLimite}+`;
}

async function cobelSalvarConfigSensorLocal(recarregarModelo = false) {
    const selModelo = document.getElementById('admin-sensor-modelo');
    const rangeConf = document.getElementById('admin-sensor-conf');
    const selCam = document.getElementById('admin-sensor-camera');
    const inpInicio = document.getElementById('admin-sensor-inicio');
    const inpMax = document.getElementById('admin-sensor-max');
    if (selModelo) localStorage.setItem(COBEL_SENSOR_KEYS.modelo, selModelo.value);
    if (rangeConf) localStorage.setItem(COBEL_SENSOR_KEYS.conf, rangeConf.value);
    if (selCam) localStorage.setItem(COBEL_SENSOR_KEYS.cameraId, selCam.value);
    if (!CONFIG_GLOBAL.fila) CONFIG_GLOBAL.fila = { ...FILA_REFEITORIO_PADRAO };
    if (inpInicio) CONFIG_GLOBAL.fila.inicioContagem = Math.max(0, Math.min(30, parseInt(inpInicio.value, 10) || 0));
    if (inpMax) CONFIG_GLOBAL.fila.limiteMaximo = Math.max(5, Math.min(40, parseInt(inpMax.value, 10) || 10));
    cobelAtualizarPreviewRegraSensor();

    if (recarregarModelo && cobelSensorEstado.ativo && selModelo) {
        cobelSensorEstado.historico = [];
        const limiar = (Number(localStorage.getItem(COBEL_SENSOR_KEYS.conf) || 35)) / 100;
        try {
            await cobelGarantirModeloModoAtual(selModelo.value, limiar);
        } catch (err) {
            cobelSetDiagSensor('admin-diag-modelo', 'Erro');
            console.warn('Erro ao trocar modelo do sensor:', err.message);
        }
    }
}

function cobelToggleSensorAutoPC(ativado) {
    localStorage.setItem(COBEL_SENSOR_KEYS.autoPc, ativado ? 'true' : 'false');
    if (ativado && !cobelSensorEstado.ativo) {
        cobelIniciarSensorFilaLocal(false);
    }
}

async function cobelListarCamerasSensorAdmin() {
    const selCam = document.getElementById('admin-sensor-camera');
    if (!selCam || !navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter(d => d.kind === 'videoinput');
        const salva = localStorage.getItem(COBEL_SENSOR_KEYS.cameraId) || '';
        selCam.innerHTML = '<option value="">Câmera padrão deste PC</option>';
        cameras.forEach((cam, idx) => {
            const opt = document.createElement('option');
            opt.value = cam.deviceId;
            opt.textContent = cam.label || `Webcam ${idx + 1}`;
            selCam.appendChild(opt);
        });
        if (salva) selCam.value = salva;
    } catch (e) {
        // ignora
    }
}

function cobelInicializarUiSensorAdmin() {
    const chkAuto = document.getElementById('admin-sensor-auto');
    const selModelo = document.getElementById('admin-sensor-modelo');
    const rangeConf = document.getElementById('admin-sensor-conf');
    const confVal = document.getElementById('admin-sensor-conf-val');
    const inpInicio = document.getElementById('admin-sensor-inicio');
    const inpMax = document.getElementById('admin-sensor-max');
    const btnIni = document.getElementById('admin-sensor-btn-iniciar');
    const btnPar = document.getElementById('admin-sensor-btn-parar');

    if (chkAuto) chkAuto.checked = localStorage.getItem(COBEL_SENSOR_KEYS.autoPc) === 'true';
    const modeloSalvo = cobelObterModeloSensorSalvo();
    if (selModelo) selModelo.value = modeloSalvo;
    const confSalva = localStorage.getItem(COBEL_SENSOR_KEYS.conf) || '35';
    if (rangeConf) rangeConf.value = confSalva;
    if (confVal) confVal.textContent = `${confSalva}%`;
    const { inicio, maxLimite } = cobelObterLimitesSensorLocal();
    if (inpInicio) inpInicio.value = String(inicio);
    if (inpMax) inpMax.value = String(maxLimite);
    cobelAtualizarPreviewRegraSensor();
    if (btnIni) btnIni.disabled = cobelSensorEstado.ativo;
    if (btnPar) btnPar.disabled = !cobelSensorEstado.ativo;

    if (cobelSensorEstado.ativo && cobelSensorEstado.stream) {
        const videoPreview = document.getElementById('admin-sensor-video');
        const placeholder = document.getElementById('admin-sensor-placeholder');
        if (videoPreview) {
            videoPreview.srcObject = cobelSensorEstado.stream;
            videoPreview.play().catch(() => {});
        }
        if (placeholder) placeholder.style.display = 'none';
    }

    cobelListarCamerasSensorAdmin();
}

function cobelCalcularMedianaSensor(vals) {
    if (!vals.length) return 0;
    const ord = [...vals].sort((a, b) => a - b);
    return ord[Math.floor(ord.length / 2)];
}

function cobelObterVideoSensorBg() {
    let v = document.getElementById('cobel-sensor-video-bg');
    if (!v) {
        v = document.createElement('video');
        v.id = 'cobel-sensor-video-bg';
        v.playsInline = true;
        v.muted = true;
        v.autoplay = true;
        v.style.cssText = 'position:fixed;bottom:0;right:0;width:2px;height:2px;opacity:0.001;pointer-events:none;z-index:-1;';
        document.body.appendChild(v);
    }
    return v;
}

async function cobelExecutarDeteccaoSensorLocal() {
    const videoEl = cobelObterVideoSensorBg();
    const canvasEl = document.getElementById('admin-sensor-canvas');
    if (!cobelSensorEstado.ativo || !videoEl || cobelSensorEstado.detectando || videoEl.readyState < 2) {
        return;
    }

    cobelSensorEstado.detectando = true;
    try {
        const modo = cobelObterModeloSensorSalvo();
        const limiar = (Number(localStorage.getItem(COBEL_SENSOR_KEYS.conf) || 35)) / 100;
        await cobelGarantirModeloModoAtual(modo, limiar);

        let detectados = [];
        let qtdRostos = 0;
        let qtdCorposExtras = 0;

        if (modo === 'face_full') {
            detectados = await cobelDetectarRostosEmTiles(videoEl, limiar);
            qtdRostos = detectados.length;
        } else if (modo === 'face_hibrido') {
            const rostos = await cobelDetectarRostosEmTiles(videoEl, limiar);
            qtdRostos = rostos.length;
            const preds = cobelSensorEstado.modeloIA ? await cobelSensorEstado.modeloIA.detect(videoEl, 35, limiar) : [];
            const corpos = preds
                .filter(p => p.class === 'person' && p.score >= limiar)
                .map(p => ({ bbox: p.bbox, score: p.score, tipo: 'corpo' }));

            // Mantém apenas corpos que ainda não contêm um rosto detectado (pega quem está de costas/lado)
            const corposSemRosto = corpos.filter((c) => {
                const [px, py, pw, ph] = c.bbox;
                const temRostoDentro = rostos.some((r) => {
                    const [fx, fy, fw, fh] = r.bbox;
                    const fcx = fx + fw / 2;
                    const fcy = fy + fh / 2;
                    return fcx >= (px - pw * 0.1) && fcx <= (px + pw * 1.1) &&
                           fcy >= (py - ph * 0.15) && fcy <= (py + ph * 0.75);
                });
                return !temRostoDentro;
            });
            qtdCorposExtras = corposSemRosto.length;
            detectados = [...rostos, ...corposSemRosto];
        } else {
            const preds = cobelSensorEstado.modeloIA ? await cobelSensorEstado.modeloIA.detect(videoEl, 35, limiar) : [];
            detectados = preds
                .filter(p => p.class === 'person' && p.score >= limiar)
                .map(p => ({ bbox: p.bbox, score: p.score, tipo: 'corpo' }));
            qtdCorposExtras = detectados.length;
        }

        cobelSensorEstado.ultimaInstantanea = detectados.length;
        cobelSensorEstado.historico.push(detectados.length);
        if (cobelSensorEstado.historico.length > 5) cobelSensorEstado.historico.shift();
        cobelSensorEstado.ultimaSuavizada = cobelCalcularMedianaSensor(cobelSensorEstado.historico);

        const ajustada = cobelCalcularContagemAjustada(cobelSensorEstado.ultimaSuavizada);
        const info = formatarTextoFilaDashboard(ajustada.acimaDoLimite ? (ajustada.maxLimite + 1) : ajustada.total, ajustada.maxLimite);

        // Atualiza imediatamente o bargraph local e localStorage
        const payloadLocal = {
            count: ajustada.acimaDoLimite ? (ajustada.maxLimite + 1) : ajustada.total,
            maxLimite: ajustada.maxLimite,
            acimaDoLimite: ajustada.acimaDoLimite,
            acimaDe10: ajustada.acimaDoLimite,
            texto: info.texto,
            nivel: info.nivel,
            updatedAt: Date.now()
        };
        try {
            localStorage.setItem('cobel_fila_local_teste', JSON.stringify(payloadLocal));
        } catch (e) {}
        renderizarBadgeFilaRefeitorio(payloadLocal);

        // Só desenha prévia com caixas se a aba do sensor no Painel Admin estiver aberta
        const tabSensor = document.getElementById('tab-sensor-fila');
        const abaVisivel = painelAdminEstaAberto() && tabSensor && tabSensor.classList.contains('active');
        if (abaVisivel) {
            const numEl = document.getElementById('admin-sensor-numero');
            const txtEl = document.getElementById('admin-sensor-texto');
            const subEl = document.getElementById('admin-sensor-sub');
            if (numEl) numEl.textContent = ajustada.acimaDoLimite ? `${ajustada.maxLimite}+` : String(ajustada.total);
            if (txtEl) txtEl.textContent = info.texto;
            if (subEl) {
                const detalheModo = modo === 'face_hibrido'
                    ? `Rostos: ${qtdRostos} + Costas/Corpo: ${qtdCorposExtras}`
                    : (modo === 'face_full' ? `Rostos: ${qtdRostos}` : `Corpos: ${qtdCorposExtras}`);
                subEl.textContent = `${detalheModo} (mediana ${cobelSensorEstado.ultimaSuavizada}) • Estimativa: ${ajustada.acimaDoLimite ? ajustada.maxLimite + '+' : ajustada.total}`;
            }

            if (canvasEl) {
                if (videoEl.videoWidth && (canvasEl.width !== videoEl.videoWidth || canvasEl.height !== videoEl.videoHeight)) {
                    canvasEl.width = videoEl.videoWidth;
                    canvasEl.height = videoEl.videoHeight;
                }
                const ctx = canvasEl.getContext('2d');
                ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
                detectados.forEach((p, idx) => {
                    const [x, y, w, h] = p.bbox;
                    const ehRosto = p.tipo === 'rosto';
                    ctx.strokeStyle = ehRosto ? '#38bdf8' : '#22c55e';
                    ctx.lineWidth = ehRosto ? 2.5 : 3;
                    ctx.strokeRect(x, y, w, h);
                    const prefixo = ehRosto ? 'R' : 'P';
                    const lbl = `${prefixo}#${idx + 1} (${Math.round((p.score || 0) * 100)}%)`;
                    ctx.font = 'bold 13px Segoe UI, sans-serif';
                    const tw = ctx.measureText(lbl).width;
                    ctx.fillStyle = ehRosto ? 'rgba(2, 132, 199, 0.88)' : 'rgba(0, 104, 55, 0.85)';
                    ctx.fillRect(x, Math.max(0, y - 20), tw + 10, 18);
                    ctx.fillStyle = '#fff';
                    ctx.fillText(lbl, x + 5, Math.max(13, y - 6));
                });
            }
        }
    } catch (err) {
        console.warn('Sensor fila detecção:', err.message);
    } finally {
        cobelSensorEstado.detectando = false;
    }
}

async function cobelEnviarContagemFilaGet(manual = false) {
    const urlBase = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila && CONFIG_GLOBAL.fila.urlAppsScriptFila) || FILA_REFEITORIO_PADRAO.urlAppsScriptFila;
    if (!urlBase || !urlBase.startsWith('https://script.google.com/')) return;

    const ajustada = cobelCalcularContagemAjustada(cobelSensorEstado.ultimaSuavizada);
    const countEnvio = ajustada.acimaDoLimite ? (ajustada.maxLimite + 1) : ajustada.total;
    const sep = urlBase.includes('?') ? '&' : '?';
    const urlFinal = `${urlBase}${sep}action=set&count=${encodeURIComponent(countEnvio)}&max=${encodeURIComponent(ajustada.maxLimite)}&t=${Date.now()}`;

    try {
        const resp = await fetch(urlFinal, { method: 'GET', cache: 'no-store' });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        cobelSetDiagSensor('admin-diag-sync', `OK (${hora})`);
        if (manual) alert(`Envio GET realizado com sucesso! (Contagem enviada: ${ajustada.acimaDoLimite ? ajustada.maxLimite + '+' : countEnvio}, limite: ${ajustada.maxLimite})`);
    } catch (err) {
        cobelSetDiagSensor('admin-diag-sync', 'Erro GET');
        if (manual) alert(`Erro no envio GET: ${err.message}`);
    }
}

async function cobelIniciarSensorFilaLocal(silencioso = false) {
    if (cobelSensorEstado.ativo) return;
    const videoBg = cobelObterVideoSensorBg();
    const videoPreview = document.getElementById('admin-sensor-video');
    const canvasEl = document.getElementById('admin-sensor-canvas');
    const placeholder = document.getElementById('admin-sensor-placeholder');
    const btnIni = document.getElementById('admin-sensor-btn-iniciar');
    const btnPar = document.getElementById('admin-sensor-btn-parar');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        cobelSetDiagSensor('admin-diag-camera', 'Indisponível');
        return;
    }

    if (btnIni) btnIni.disabled = true;
    cobelSensorEstado.historico = [];

    try {
        cobelSetDiagSensor('admin-diag-camera', 'Abrindo...');
        const deviceId = localStorage.getItem(COBEL_SENSOR_KEYS.cameraId) || '';
        const constraints = {
            video: deviceId
                ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }
                : { width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: false
        };
        cobelSensorEstado.stream = await navigator.mediaDevices.getUserMedia(constraints);
        videoBg.srcObject = cobelSensorEstado.stream;
        await videoBg.play();
        if (videoPreview) {
            videoPreview.srcObject = cobelSensorEstado.stream;
            videoPreview.play().catch(() => {});
        }
        if (canvasEl) {
            canvasEl.width = videoBg.videoWidth || 1280;
            canvasEl.height = videoBg.videoHeight || 720;
        }
        if (placeholder) placeholder.style.display = 'none';
        cobelSetDiagSensor('admin-diag-camera', `OK (${videoBg.videoWidth}x${videoBg.videoHeight})`);
        cobelListarCamerasSensorAdmin();

        const modo = cobelObterModeloSensorSalvo();
        const limiar = (Number(localStorage.getItem(COBEL_SENSOR_KEYS.conf) || 35)) / 100;
        await cobelGarantirModeloModoAtual(modo, limiar);

        cobelSensorEstado.ativo = true;
        if (btnPar) btnPar.disabled = false;

        await cobelExecutarDeteccaoSensorLocal();
        cobelSensorEstado.timerDeteccao = setInterval(cobelExecutarDeteccaoSensorLocal, 2000);
        await cobelEnviarContagemFilaGet(false);
        cobelSensorEstado.timerEnvio = setInterval(() => cobelEnviarContagemFilaGet(false), 15000);
    } catch (err) {
        cobelSetDiagSensor('admin-diag-camera', 'Erro/Negada');
        console.warn('Falha ao iniciar sensor local da fila:', err.message);
        cobelPararSensorFilaLocal();
        if (!silencioso) alert(`Não foi possível iniciar o sensor da webcam: ${err.message}`);
    }
}

function cobelPararSensorFilaLocal() {
    cobelSensorEstado.ativo = false;
    if (cobelSensorEstado.timerDeteccao) {
        clearInterval(cobelSensorEstado.timerDeteccao);
        cobelSensorEstado.timerDeteccao = null;
    }
    if (cobelSensorEstado.timerEnvio) {
        clearInterval(cobelSensorEstado.timerEnvio);
        cobelSensorEstado.timerEnvio = null;
    }
    if (cobelSensorEstado.stream) {
        cobelSensorEstado.stream.getTracks().forEach(t => t.stop());
        cobelSensorEstado.stream = null;
    }
    const videoBg = document.getElementById('cobel-sensor-video-bg');
    const videoEl = document.getElementById('admin-sensor-video');
    const canvasEl = document.getElementById('admin-sensor-canvas');
    const placeholder = document.getElementById('admin-sensor-placeholder');
    const btnIni = document.getElementById('admin-sensor-btn-iniciar');
    const btnPar = document.getElementById('admin-sensor-btn-parar');
    if (videoBg) videoBg.srcObject = null;
    if (videoEl) videoEl.srcObject = null;
    if (canvasEl) canvasEl.getContext('2d').clearRect(0, 0, canvasEl.width, canvasEl.height);
    if (placeholder) placeholder.style.display = 'block';
    if (btnIni) btnIni.disabled = false;
    if (btnPar) btnPar.disabled = true;
    const numEl = document.getElementById('admin-sensor-numero');
    const txtEl = document.getElementById('admin-sensor-texto');
    if (numEl) numEl.textContent = '--';
    if (txtEl) txtEl.textContent = 'Sensor parado';
}

async function atualizarStatusFilaRefeitorio() {
    const urlConfig = (CONFIG_GLOBAL && CONFIG_GLOBAL.fila && CONFIG_GLOBAL.fila.urlAppsScriptFila) || FILA_REFEITORIO_PADRAO.urlAppsScriptFila;
    const urlLocal = (() => {
        try { return localStorage.getItem('cobel_fila_apps_script_url') || ''; } catch (e) { return ''; }
    })();
    const urlFinal = (urlConfig || urlLocal).trim();

    if (urlFinal && urlFinal.startsWith('https://script.google.com/')) {
        try {
            const sep = urlFinal.includes('?') ? '&' : '?';
            const resp = await fetch(`${urlFinal}${sep}action=get&t=${Date.now()}`, {
                method: 'GET',
                cache: 'no-store'
            });
            if (resp.ok) {
                const json = await resp.json();
                if (json && json.ok && json.online !== false && typeof json.count === 'number') {
                    renderizarBadgeFilaRefeitorio(json);
                    return;
                }
            }
        } catch (err) {
            // fallback silencioso para teste local
        }
    }

    // Fallback para teste local no mesmo navegador onde sensor-fila.html está rodando
    try {
        const salvoLocal = localStorage.getItem('cobel_fila_local_teste');
        if (salvoLocal) {
            renderizarBadgeFilaRefeitorio(JSON.parse(salvoLocal));
            return;
        }
    } catch (e) {
        // ignora
    }

    renderizarBadgeFilaRefeitorio(null);
}

// =========================================================================
// 🎉 TEMAS FESTIVOS (NATAL, RÉVEILLON COM FOGOS, CARNAVAL, PÁSCOA, JUNINA)
//    + AGENDAMENTO AUTOMÁTICO + VITRINE DE ÁLBUNS GOOGLE FOTOS
// =========================================================================
let fogosRafId = null;
let fogosResizeHandler = null;
let ultimoTemaAplicadoChave = '';
let timerVerificacaoTema = null;

function obterTemaEventoPadraoDashboard() {
    if (CONFIG_GLOBAL && typeof CONFIG_GLOBAL.temaEvento === 'string') {
        return CONFIG_GLOBAL.temaEvento;
    }
    return (CONFIG_GLOBAL && CONFIG_GLOBAL.temaNatal === false) ? 'nenhum' : 'natal';
}

function parsearDataHoraTemaLocal(str) {
    if (!str || typeof str !== 'string') return null;
    const limpa = str.trim().replace(' ', 'T');
    const dt = new Date(limpa);
    return isNaN(dt.getTime()) ? null : dt.getTime();
}

function resolverTemaAtivoDashboard(agoraMs = Date.now()) {
    const agenda = Array.isArray(CONFIG_GLOBAL?.agendamentoTemas) ? CONFIG_GLOBAL.agendamentoTemas : [];
    for (const item of agenda) {
        if (!item || !item.tema) continue;
        const ini = parsearDataHoraTemaLocal(item.inicio);
        const fim = parsearDataHoraTemaLocal(item.fim);
        if (ini !== null && agoraMs < ini) continue;
        if (fim !== null && agoraMs > fim) continue;
        if (ini !== null || fim !== null) {
            return {
                tema: String(item.tema).toLowerCase(),
                intensidade: String(item.intensidade || CONFIG_GLOBAL?.intensidadeTema || 'media').toLowerCase(),
                origem: 'agendado',
                regra: item
            };
        }
    }
    return {
        tema: obterTemaEventoPadraoDashboard().toLowerCase(),
        intensidade: String(CONFIG_GLOBAL?.intensidadeTema || 'media').toLowerCase(),
        origem: 'padrao',
        regra: null
    };
}

function obterTemaEventoDashboardAtual() {
    return resolverTemaAtivoDashboard().tema;
}

function pararFogosReveillon() {
    if (fogosRafId) {
        cancelAnimationFrame(fogosRafId);
        fogosRafId = null;
    }
    if (fogosResizeHandler) {
        window.removeEventListener('resize', fogosResizeHandler);
        fogosResizeHandler = null;
    }
}

function iniciarFogosReveillon(container, nivel) {
    pararFogosReveillon();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    const canvas = document.createElement('canvas');
    canvas.className = 'tema-fogos-canvas';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ajustarTamanho = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ajustarTamanho();
    fogosResizeHandler = ajustarTamanho;
    window.addEventListener('resize', fogosResizeHandler);

    const cfgNivel = {
        baixa: { intervaloMs: 2600, particulasPorFogo: 26, alphaMax: 0.58, maxFoguetes: 2 },
        media: { intervaloMs: 1550, particulasPorFogo: 38, alphaMax: 0.74, maxFoguetes: 3 },
        alta:  { intervaloMs: 920,  particulasPorFogo: 52, alphaMax: 0.88, maxFoguetes: 5 }
    }[nivel] || { intervaloMs: 1550, particulasPorFogo: 38, alphaMax: 0.74, maxFoguetes: 3 };

    const coresFogos = ['#fde047', '#fbbf24', '#f59e0b', '#ffffff', '#38bdf8', '#f472b6', '#a78bfa', '#34d399'];
    const foguetes = [];
    const faiscas = [];
    let ultimoDisparo = 0;

    const lancarFoguete = () => {
        if (foguetes.length >= cfgNivel.maxFoguetes) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        foguetes.push({
            x: w * (0.1 + Math.random() * 0.8),
            y: h + 10,
            vx: (Math.random() - 0.5) * 1.4,
            vy: -(7.2 + Math.random() * 3.4),
            alvoY: h * (0.12 + Math.random() * 0.42),
            cor: coresFogos[Math.floor(Math.random() * coresFogos.length)]
        });
    };

    const explodir = (x, y, corBase) => {
        const corSec = coresFogos[Math.floor(Math.random() * coresFogos.length)];
        const qtd = cfgNivel.particulasPorFogo;
        for (let i = 0; i < qtd; i++) {
            const ang = (Math.PI * 2 * i) / qtd + (Math.random() - 0.5) * 0.16;
            const vel = 1.4 + Math.random() * 3.9;
            faiscas.push({
                x,
                y,
                vx: Math.cos(ang) * vel,
                vy: Math.sin(ang) * vel,
                vida: 1,
                decaimento: 0.011 + Math.random() * 0.012,
                tamanho: 1.5 + Math.random() * 2.1,
                cor: i % 3 === 0 ? corSec : corBase
            });
        }
    };

    // Dispara 2 fogos iniciais para já ficar visível imediatamente
    lancarFoguete();
    setTimeout(() => { if (fogosRafId) lancarFoguete(); }, 450);

    const animar = (ts) => {
        if (!document.body.contains(canvas)) {
            pararFogosReveillon();
            return;
        }
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (ts - ultimoDisparo > cfgNivel.intervaloMs * (0.7 + Math.random() * 0.6)) {
            lancarFoguete();
            ultimoDisparo = ts;
        }

        for (let i = foguetes.length - 1; i >= 0; i--) {
            const f = foguetes[i];
            f.x += f.vx;
            f.y += f.vy;
            f.vy += 0.08;

            ctx.save();
            ctx.globalAlpha = cfgNivel.alphaMax * 0.85;
            ctx.fillStyle = f.cor;
            ctx.beginPath();
            ctx.arc(f.x, f.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (f.y <= f.alvoY || f.vy >= -0.6) {
                explodir(f.x, f.y, f.cor);
                foguetes.splice(i, 1);
            }
        }

        for (let i = faiscas.length - 1; i >= 0; i--) {
            const p = faiscas[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.982;
            p.vy = p.vy * 0.982 + 0.045;
            p.vida -= p.decaimento;

            if (p.vida <= 0) {
                faiscas.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = Math.max(0, p.vida * cfgNivel.alphaMax);
            ctx.fillStyle = p.cor;
            ctx.shadowColor = p.cor;
            ctx.shadowBlur = 7;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.tamanho, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        fogosRafId = requestAnimationFrame(animar);
    };

    fogosRafId = requestAnimationFrame(animar);
}

function aplicarTemaEventoDashboard(tema, intensidade) {
    const t = (tema || 'nenhum').toLowerCase();
    const nivel = (intensidade || (CONFIG_GLOBAL && CONFIG_GLOBAL.intensidadeTema) || 'media').toLowerCase();
    ultimoTemaAplicadoChave = `${t}|${nivel}`;

    document.body.classList.toggle('tema-natal', t === 'natal');
    document.body.classList.toggle('tema-evento-ativo', t !== 'nenhum');
    document.body.setAttribute('data-tema-evento', t);
    document.body.setAttribute('data-tema-intensidade', nivel);

    const frame = document.getElementById('natal-luzes-frame');
    const neve = document.getElementById('natal-neve-layer');
    if (!frame || !neve) return;

    pararFogosReveillon();
    frame.innerHTML = '';
    neve.innerHTML = '';
    if (t === 'nenhum') return;

    const presetsIntensidade = {
        baixa: { qtdParticulas: 12, opacidadeBase: 0.20, brilhoMult: 0.55, qtdH: 18, qtdV: 9, tamanhoExtra: -1 },
        media: { qtdParticulas: 24, opacidadeBase: 0.34, brilhoMult: 1.0, qtdH: 28, qtdV: 14, tamanhoExtra: 0 },
        alta: { qtdParticulas: 42, opacidadeBase: 0.52, brilhoMult: 1.45, qtdH: 36, qtdV: 18, tamanhoExtra: 2 }
    };
    const intCfg = presetsIntensidade[nivel] || presetsIntensidade.media;

    const paletas = {
        natal: {
            luzes: ['#ff4d4f', '#fde047', '#4ade80', '#38bdf8'],
            simbolos: ['❄', '•', '✦'],
            coresParticulas: ['#e0f2fe', '#ffffff', '#bae6fd']
        },
        reveillon: {
            luzes: ['#fde047', '#f59e0b', '#fef08a', '#ffffff'],
            fogos: true
        },
        carnaval: {
            luzes: ['#f43f5e', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#fb923c'],
            carnavalEspecial: true,
            coresParticulas: ['#f43f5e', '#facc15', '#22c55e', '#38bdf8', '#c084fc', '#fb923c']
        },
        pascoa: {
            luzes: ['#f9a8d4', '#fde68a', '#a7f3d0', '#bfdbfe'],
            simbolos: ['✦', '•', '✿'],
            coresParticulas: ['#fbcfe8', '#fef08a', '#a7f3d0', '#ddd6fe']
        },
        junina: {
            bandeirinhas: ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f97316', '#ec4899'],
            simbolos: ['✦', '•'],
            coresParticulas: ['#fde047', '#fb923c']
        }
    };

    const cfg = paletas[t];
    if (!cfg) return;

    if (cfg.bandeirinhas) {
        const fioTopo = document.createElement('div');
        fioTopo.className = 'natal-fio natal-fio-topo';
        fioTopo.style.borderTopColor = 'rgba(250, 204, 21, 0.45)';
        fioTopo.style.opacity = nivel === 'baixa' ? '0.7' : '1';
        for (let i = 0; i < intCfg.qtdH; i++) {
            const b = document.createElement('span');
            b.className = 'natal-bandeirinha';
            b.style.borderTopColor = cfg.bandeirinhas[i % cfg.bandeirinhas.length];
            fioTopo.appendChild(b);
        }
        frame.appendChild(fioTopo);
    } else if (cfg.luzes) {
        const glowBlur = Math.round(8 * intCfg.brilhoMult);
        const glowSpread = Math.max(1, Math.round(2 * intCfg.brilhoMult));
        const criarFio = (classeFio, qtd) => {
            const fio = document.createElement('div');
            fio.className = `natal-fio ${classeFio}`;
            fio.style.opacity = nivel === 'baixa' ? '0.68' : '1';
            for (let i = 0; i < qtd; i++) {
                const lamp = document.createElement('span');
                const cor = cfg.luzes[i % cfg.luzes.length];
                lamp.className = 'natal-lampada';
                lamp.style.background = cor;
                lamp.style.boxShadow = `0 0 ${glowBlur}px ${glowSpread}px ${cor}cc`;
                lamp.style.animationDelay = `${((i % 4) * 0.45).toFixed(2)}s`;
                fio.appendChild(lamp);
            }
            return fio;
        };

        frame.appendChild(criarFio('natal-fio-topo', intCfg.qtdH));
        frame.appendChild(criarFio('natal-fio-base', intCfg.qtdH));
        frame.appendChild(criarFio('natal-fio-esq', intCfg.qtdV));
        frame.appendChild(criarFio('natal-fio-dir', intCfg.qtdV));
    }

    if (cfg.fogos) {
        iniciarFogosReveillon(neve, nivel);
        return;
    }

    if (cfg.carnavalEspecial) {
        // Confetes coloridos girando em 3D
        const qtdConfetes = Math.max(18, Math.round(intCfg.qtdParticulas * 0.85));
        for (let i = 0; i < qtdConfetes; i++) {
            const c = document.createElement('span');
            c.className = `carnaval-confete${i % 3 === 0 ? ' redondo' : ''}`;
            const cor = cfg.coresParticulas[i % cfg.coresParticulas.length];
            const w = i % 3 === 0 ? (9 + (i % 4) * 3) : (11 + (i % 4) * 3);
            const h = i % 3 === 0 ? w : (6 + (i % 3) * 2);
            c.style.width = `${w}px`;
            c.style.height = `${h}px`;
            c.style.background = cor;
            c.style.boxShadow = `0 0 6px ${cor}88`;
            c.style.left = `${((i * (96 / qtdConfetes) + (i % 5) * 1.6 + 1) % 98).toFixed(1)}%`;
            c.style.animationDuration = `${6.0 + (i % 6) * 1.3}s`;
            c.style.animationDelay = `${-(i * 0.65).toFixed(2)}s`;
            c.style.opacity = `${Math.min(0.94, intCfg.opacidadeBase + 0.34).toFixed(2)}`;
            neve.appendChild(c);
        }

        // Serpentinas onduladas
        const qtdSerp = Math.max(6, Math.round(intCfg.qtdParticulas * 0.28));
        for (let i = 0; i < qtdSerp; i++) {
            const s = document.createElement('span');
            s.className = 'carnaval-serpentina';
            const cor = cfg.coresParticulas[(i + 2) % cfg.coresParticulas.length];
            s.style.background = `linear-gradient(180deg, ${cor}, #ffffffcc, ${cor})`;
            s.style.left = `${((i * (92 / qtdSerp) + 4) % 96).toFixed(1)}%`;
            s.style.animationDuration = `${8.0 + (i % 4) * 1.6}s`;
            s.style.animationDelay = `${-(i * 1.2).toFixed(2)}s`;
            s.style.opacity = `${Math.min(0.88, intCfg.opacidadeBase + 0.28).toFixed(2)}`;
            neve.appendChild(s);
        }

        // Máscaras de carnaval e notas musicais flutuando
        const simbolosCarnaval = ['🎭', '🎉', '🎭', '🎶', '✨'];
        const qtdMascaras = nivel === 'baixa' ? 5 : (nivel === 'alta' ? 12 : 8);
        for (let i = 0; i < qtdMascaras; i++) {
            const m = document.createElement('span');
            m.className = 'carnaval-mascara';
            m.textContent = simbolosCarnaval[i % simbolosCarnaval.length];
            m.style.left = `${((i * (90 / qtdMascaras) + 5) % 94).toFixed(1)}%`;
            m.style.fontSize = `${24 + (i % 3) * 6 + Math.max(0, intCfg.tamanhoExtra)}px`;
            m.style.animationDuration = `${10 + (i % 4) * 2.2}s`;
            m.style.animationDelay = `${-(i * 1.6).toFixed(2)}s`;
            m.style.opacity = `${Math.min(0.88, intCfg.opacidadeBase + 0.30).toFixed(2)}`;
            neve.appendChild(m);
        }

        // Máscaras discretas decorando os cantos superiores
        const cantoEsq = document.createElement('span');
        cantoEsq.className = 'carnaval-mascara-canto';
        cantoEsq.textContent = '🎭';
        cantoEsq.style.top = '18px';
        cantoEsq.style.left = '18px';
        const cantoDir = document.createElement('span');
        cantoDir.className = 'carnaval-mascara-canto';
        cantoDir.textContent = '🎭';
        cantoDir.style.top = '18px';
        cantoDir.style.right = '18px';
        cantoDir.style.animationDelay = '1.8s';
        frame.appendChild(cantoEsq);
        frame.appendChild(cantoDir);
        return;
    }

    for (let i = 0; i < intCfg.qtdParticulas; i++) {
        const floco = document.createElement('span');
        floco.className = 'natal-floco';
        floco.textContent = cfg.simbolos[i % cfg.simbolos.length];
        floco.style.left = `${((i * (96 / intCfg.qtdParticulas) + (i % 3) * 1.4 + 1.5) % 98).toFixed(1)}%`;
        floco.style.color = cfg.coresParticulas[i % cfg.coresParticulas.length];
        floco.style.fontSize = `${Math.max(7, 9 + (i % 4) * 3 + intCfg.tamanhoExtra)}px`;
        floco.style.animationDuration = `${11 + (i % 6) * 2.3}s`;
        floco.style.animationDelay = `${-(i * 1.2).toFixed(1)}s`;
        floco.style.opacity = `${Math.min(0.85, intCfg.opacidadeBase + (i % 4) * 0.08).toFixed(2)}`;
        neve.appendChild(floco);
    }
}

function verificarAgendamentoTemaDashboard() {
    const adminAberto = document.getElementById('cobel-tela-admin')?.style.display === 'block';
    if (adminAberto) return;
    const resolvido = resolverTemaAtivoDashboard();
    const chave = `${resolvido.tema}|${resolvido.intensidade}`;
    if (chave !== ultimoTemaAplicadoChave) {
        aplicarTemaEventoDashboard(resolvido.tema, resolvido.intensidade);
    }
}

if (!timerVerificacaoTema) {
    timerVerificacaoTema = setInterval(verificarAgendamentoTemaDashboard, 60000);
}

// --- Admin: Agendamento Automático de Temas ---
function cobelAgendaTemasRender() {
    const listaEl = document.getElementById('cfg-agenda-temas-lista');
    if (!listaEl) return;
    const agenda = Array.isArray(CONFIG_GLOBAL.agendamentoTemas) ? CONFIG_GLOBAL.agendamentoTemas : [];
    if (agenda.length === 0) {
        listaEl.innerHTML = `<div class="cobel-agenda-vazio">Nenhum tema agendado. Clique em "➕ Agendar Tema" para programar a entrada e saída automática (ex: Carnaval nas férias).</div>`;
        return;
    }
    listaEl.innerHTML = agenda.map((item, idx) => {
        const iniVal = (item.inicio || '').replace(' ', 'T');
        const fimVal = (item.fim || '').replace(' ', 'T');
        const t = item.tema || 'carnaval';
        const intVal = item.intensidade || 'alta';
        return `
            <div class="cobel-agenda-row" data-agenda-idx="${idx}">
                <select class="agenda-tema-select" title="Tema">
                    <option value="natal" ${t === 'natal' ? 'selected' : ''}>🎄 Natal</option>
                    <option value="reveillon" ${t === 'reveillon' ? 'selected' : ''}>🎆 Réveillon (Fogos)</option>
                    <option value="carnaval" ${t === 'carnaval' ? 'selected' : ''}>🎭 Carnaval</option>
                    <option value="pascoa" ${t === 'pascoa' ? 'selected' : ''}>🐰 Páscoa</option>
                    <option value="junina" ${t === 'junina' ? 'selected' : ''}>🌽 Festa Junina</option>
                    <option value="nenhum" ${t === 'nenhum' ? 'selected' : ''}>⚪ Nenhum</option>
                </select>
                <select class="agenda-intensidade-select" title="Intensidade">
                    <option value="baixa" ${intVal === 'baixa' ? 'selected' : ''}>🌙 Baixa</option>
                    <option value="media" ${intVal === 'media' ? 'selected' : ''}>✨ Média</option>
                    <option value="alta" ${intVal === 'alta' ? 'selected' : ''}>🎉 Alta</option>
                </select>
                <input type="datetime-local" class="agenda-inicio-input" value="${iniVal}" title="Data e hora de entrada">
                <input type="datetime-local" class="agenda-fim-input" value="${fimVal}" title="Data e hora de saída">
                <button type="button" class="cobel-btn-adicionar" style="padding:5px 9px; font-size:0.78rem; background:#0284c7;" onclick="cobelAgendaTemasPrever(this)" title="Pré-visualizar este tema ao vivo">👁️</button>
                <button type="button" class="cobel-btn-excluir" onclick="cobelAgendaTemasRemover(${idx})" title="Remover agendamento">❌</button>
            </div>
        `;
    }).join('');
}

function cobelAgendaTemasPrever(btn) {
    const row = btn.closest('.cobel-agenda-row');
    if (!row) return;
    const tema = row.querySelector('.agenda-tema-select')?.value || 'nenhum';
    const intensidade = row.querySelector('.agenda-intensidade-select')?.value || 'media';
    aplicarTemaEventoDashboard(tema, intensidade);
}

function cobelLerAgendaTemasHTML() {
    const rows = document.querySelectorAll('#cfg-agenda-temas-lista .cobel-agenda-row');
    const lista = [];
    rows.forEach(row => {
        const tema = row.querySelector('.agenda-tema-select')?.value || 'carnaval';
        const intensidade = row.querySelector('.agenda-intensidade-select')?.value || 'media';
        const inicio = (row.querySelector('.agenda-inicio-input')?.value || '').replace('T', ' ').trim();
        const fim = (row.querySelector('.agenda-fim-input')?.value || '').replace('T', ' ').trim();
        if (inicio || fim) {
            lista.push({ tema, intensidade, inicio, fim });
        }
    });
    return lista;
}

function cobelAgendaTemasAdicionar() {
    CONFIG_GLOBAL.agendamentoTemas = cobelLerAgendaTemasHTML();
    CONFIG_GLOBAL.agendamentoTemas.push({ tema: 'carnaval', intensidade: 'alta', inicio: '', fim: '' });
    cobelAgendaTemasRender();
    cobelAtualizarStatusTemaAtivoAdmin();
}

function cobelAgendaTemasRemover(idx) {
    CONFIG_GLOBAL.agendamentoTemas = cobelLerAgendaTemasHTML();
    CONFIG_GLOBAL.agendamentoTemas.splice(idx, 1);
    cobelAgendaTemasRender();
    cobelAtualizarStatusTemaAtivoAdmin();
}

function cobelAtualizarStatusTemaAtivoAdmin() {
    const el = document.getElementById('cfg-tema-ativo-agora');
    if (!el) return;
    const res = resolverTemaAtivoDashboard();
    const nomes = { nenhum: 'Nenhum', natal: '🎄 Natal', reveillon: '🎆 Réveillon', carnaval: '🎭 Carnaval', pascoa: '🐰 Páscoa', junina: '🌽 Festa Junina' };
    el.textContent = res.origem === 'agendado'
        ? `✅ Ativo agora (por agendamento): ${nomes[res.tema] || res.tema} (${res.intensidade})`
        : `ℹ️ Ativo agora (tema padrão): ${nomes[res.tema] || res.tema} (${res.intensidade})`;
}

// --- Admin & Vitrine: Álbuns Públicos do Google Fotos (COBEL) ---
function cobelAlbunsGoogleRender() {
    const listaEl = document.getElementById('cfg-albuns-google-lista');
    if (!listaEl) return;
    const albuns = Array.isArray(CONFIG_GLOBAL.galeria?.albuns) ? CONFIG_GLOBAL.galeria.albuns : [];
    if (albuns.length === 0) {
        listaEl.innerHTML = `<div class="cobel-agenda-vazio">Nenhum álbum extra cadastrado. Enquanto estiver vazio, o botão "Google Fotos" abre direto o álbum principal acima.</div>`;
        return;
    }
    listaEl.innerHTML = albuns.map((alb, idx) => {
        const nomeEsc = String(alb.nome || '').replace(/"/g, '&quot;');
        const urlEsc = String(alb.url || '').replace(/"/g, '&quot;');
        return `
            <div class="cobel-album-admin-row">
                <input type="text" class="album-google-nome-input" value="${nomeEsc}" placeholder="Ex: 🎆 Réveillon 2027">
                <input type="text" class="album-google-url-input" value="${urlEsc}" placeholder="https://photos.app.goo.gl/...">
                <button type="button" class="cobel-btn-excluir" onclick="cobelAlbunsGoogleRemover(${idx})" title="Remover álbum">❌</button>
            </div>
        `;
    }).join('');
}

function cobelLerAlbunsGoogleHTML() {
    const rows = document.querySelectorAll('#cfg-albuns-google-lista .cobel-album-admin-row');
    const lista = [];
    rows.forEach(row => {
        const nome = (row.querySelector('.album-google-nome-input')?.value || '').trim();
        const url = (row.querySelector('.album-google-url-input')?.value || '').trim();
        if (nome || url) {
            lista.push({ nome: nome || 'Álbum COBEL', url });
        }
    });
    return lista;
}

function cobelAlbunsGoogleAdicionar() {
    if (!CONFIG_GLOBAL.galeria) CONFIG_GLOBAL.galeria = {};
    CONFIG_GLOBAL.galeria.albuns = cobelLerAlbunsGoogleHTML();
    CONFIG_GLOBAL.galeria.albuns.push({ nome: '', url: '' });
    cobelAlbunsGoogleRender();
}

function cobelAlbunsGoogleRemover(idx) {
    if (!CONFIG_GLOBAL.galeria) CONFIG_GLOBAL.galeria = {};
    CONFIG_GLOBAL.galeria.albuns = cobelLerAlbunsGoogleHTML();
    CONFIG_GLOBAL.galeria.albuns.splice(idx, 1);
    cobelAlbunsGoogleRender();
}

function cobelObterListaAlbunsVitrine() {
    const lista = [];
    const vistos = new Set();
    const extras = Array.isArray(CONFIG_GLOBAL.galeria?.albuns) ? CONFIG_GLOBAL.galeria.albuns : [];
    extras.forEach(a => {
        const url = String(a?.url || '').trim();
        if (url && /^https?:\/\//i.test(url) && !vistos.has(url)) {
            vistos.add(url);
            lista.push({ nome: String(a.nome || 'Álbum COBEL').trim(), url });
        }
    });
    const principal = String(CONFIG_GLOBAL.galeria?.albumGoogleFotos || '').trim();
    if (principal && /^https?:\/\//i.test(principal) && !vistos.has(principal)) {
        lista.unshift({ nome: CONFIG_GLOBAL.galeria?.titulo || '📸 Momentos P-53 (Principal)', url: principal });
    }
    return lista;
}

function cobelAbrirVitrineAlbunsGoogle(event) {
    const albuns = cobelObterListaAlbunsVitrine();
    if (albuns.length <= 1) {
        return true; // Deixa o link abrir direto no Google Fotos
    }
    if (event) event.preventDefault();
    const modal = document.getElementById('cobel-modal-albuns');
    const grid = document.getElementById('cobel-albuns-vitrine-grid');
    if (!modal || !grid) return true;

    grid.innerHTML = albuns.map(alb => {
        const nomeEsc = String(alb.nome || 'Álbum COBEL').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const urlEsc = String(alb.url || '#').replace(/"/g, '&quot;');
        return `
            <a class="cobel-album-card" href="${urlEsc}" target="_blank" rel="noopener noreferrer" onclick="cobelFecharVitrineAlbunsGoogle()">
                <span class="cobel-album-card-icone">📸</span>
                <span class="cobel-album-card-titulo">${nomeEsc}</span>
                <span class="cobel-album-card-acao">Abrir no Google Fotos ↗</span>
            </a>
        `;
    }).join('');

    modal.classList.add('aberto');
    return false;
}

function cobelFecharVitrineAlbunsGoogle() {
    const modal = document.getElementById('cobel-modal-albuns');
    if (modal) modal.classList.remove('aberto');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('cobel-modal-albuns')?.classList.contains('aberto')) {
        cobelFecharVitrineAlbunsGoogle();
    }
});

function aplicarTemaNatal(ativo) {
    aplicarTemaEventoDashboard(ativo ? 'natal' : 'nenhum', (CONFIG_GLOBAL && CONFIG_GLOBAL.intensidadeTema) || 'media');
}

// Teclado numérico virtual do popup de senha (PC — digitação só com mouse)
function cobelTeclaSenha(acao) {
    const campo = document.getElementById('cobel-campo-senha');
    if (!campo) return;
    if (acao === 'limpar') {
        campo.value = '';
    } else if (acao === 'apagar') {
        campo.value = campo.value.slice(0, -1);
    } else {
        campo.value += String(acao);
    }
    campo.focus();
}
