
const linguagensInfo = {
  kotlin: {
    nome: "Kotlin",
    sigla: "KT",
    imagem: "imagens/kotlin.jpg",
    descricaoImagem: "Logotipo da linguagem Kotlin, formado por um ícone geométrico angular em degradê azul, rosa e laranja sobre fundo branco.",
    historia: "Criada pela JetBrains em 2011 e adotada oficialmente pelo Google para Android em 2017, nasceu com o objetivo de ser moderna, segura e menos verbosa que o Java.",
    paraQueServe: "É a principal escolha para criar aplicativos Android nativos, com integração às ferramentas do sistema e código mais limpo."
  },
  swift: {
    nome: "Swift",
    sigla: "SW",
    imagem: "imagens/swift.png",
    descricaoImagem: "Logotipo da linguagem Swift, em ícone arredondado com degradê de laranja a vermelho e a silhueta branca de um pássaro em voo.",
    historia: "Lançada pela Apple em 2014 para substituir gradualmente o Objective-C, foi projetada para ser rápida, moderna e fácil de ler e manter.",
    paraQueServe: "É a linguagem oficial para desenvolver aplicativos para iPhone, iPad, Apple Watch, Mac e Apple TV."
  },
  javascript: {
    nome: "JavaScript / TypeScript",
    sigla: "JS",
    imagem: "imagens/java%20script.webp",
    descricaoImagem: "Logotipo do JavaScript em fundo amarelo vibrante com as letras JS em preto no canto inferior direito.",
    historia: "Criado em 1995 para dar movimento às páginas web, o JavaScript cresceu e ganhou o TypeScript para deixar projetos maiores mais seguros e organizados.",
    paraQueServe: "Permite construir interfaces interativas, aplicativos web e apps que rodam em Android e iOS a partir de uma mesma base de código."
  },
  python: {
    nome: "Python",
    sigla: "PY",
    imagem: "imagens/python.webp",
    descricaoImagem: "Logotipo da linguagem Python, formado por dois ícones curvos entrelaçados em azul e amarelo com pontos brancos.",
    historia: "Criado por Guido van Rossum no fim dos anos 1980 e lançado em 1991, ficou conhecido pela sintaxe simples, próxima da linguagem humana, e pela ampla comunidade.",
    paraQueServe: "Em aplicativos, atua nos bastidores: servidores, automações, análise de dados e recursos de inteligência artificial."
  },
  sql: {
    nome: "SQL",
    sigla: "SQL",
    imagem: "imagens/sql.png",
    descricaoImagem: "Ícone de cilindro representando banco de dados em tom alaranjado acompanhado da sigla SQL.",
    historia: "Surgiu na IBM na década de 1970 a partir de pesquisas sobre bancos de dados relacionais e tornou-se o padrão para lidar com dados estruturados.",
    paraQueServe: "Serve para cadastrar, consultar, atualizar e organizar dados dos aplicativos, como contas, históricos e favoritos."
  },
  csharp: {
    nome: "C# / C++",
    sigla: "C#",
    imagem: "imagens/c.png",
    descricaoImagem: "Dois emblemas hexagonais lado a lado: à esquerda o logotipo roxo de C# e à direita o logotipo azul de C++.",
    historia: "O C++ surgiu nos anos 1980 como evolução do C para alto desempenho; o C# foi criado pela Microsoft por volta de 2000 combinando produtividade e poder.",
    paraQueServe: "São muito usados em jogos digitais (especialmente o C# com a engine Unity), simulações e partes de apps que exigem alta velocidade."
  }
};

const nomesCamadas = {
  tela: "Camada 1: Tela e Visual",
  acoes: "Camada 2: Regras e Ações",
  dados: "Camada 3: Dados e Bastidores"
};

const dadosApps = {
  musica: {
    nome: "Música",
    resumo: "Aplicativo de streaming para ouvir faixas, montar playlists e descobrir artistas.",
    desafios: [
      {
        tema: "Linguagens • Mobile",
        pergunta: "Em um app de música nativo para Android ou iPhone, quais linguagens costumam montar telas e botões de reprodução?",
        opcoes: ["Kotlin e Swift", "Apenas SQL", "C# para planilhas"],
        correta: 0,
        explicacao: "Exato! Kotlin (Android) e Swift (iPhone/iPad) são muito usados para interfaces e controles nativos."
      },
      {
        tema: "Linguagens • Interação",
        pergunta: "Qual linguagem atua diretamente para fazer a barra de tempo andar e responder na hora ao clicar em pausar?",
        opcoes: ["JavaScript / TypeScript", "SQL puro", "Apenas a capa do álbum"],
        correta: 0,
        explicacao: "Correto! JavaScript / TypeScript dá resposta imediata às ações da tela e da interface."
      },
      {
        tema: "Linguagens • Dados",
        pergunta: "No app de música, qual dupla ajuda a guardar playlists/histórico e analisar o que você ouve para sugerir faixas?",
        opcoes: ["SQL e Python", "Kotlin e capa do álbum", "Apenas botão de curtir"],
        correta: 0,
        explicacao: "Muito bem! SQL organiza os dados salvos e Python é muito usado para analisar padrões e recomendações."
      },
      {
        tema: "Camadas do App",
        pergunta: "Em qual camada fica o catálogo salvo de artistas, músicas curtidas e histórico do usuário?",
        opcoes: ["1. Tela e Visual", "2. Regras e Ações", "3. Dados e Bastidores"],
        correta: 2,
        explicacao: "Correto! O que fica guardado e analisado nos bastidores pertence a Dados e Bastidores."
      },
      {
        tema: "Letramento Digital",
        pergunta: "Quando o app de música sugere músicas parecidas com as que você escutou, o que vale observar?",
        opcoes: [
          "Que as sugestões vêm do histórico de uso e vale revisar a privacidade",
          "Que o app adivinha sem nenhum registro",
          "Que botões sem contraste não afetam ninguém"
        ],
        correta: 0,
        explicacao: "Isso mesmo! Entender como o histórico alimenta recomendações ajuda no uso consciente do app."
      },
      {
        tema: "Acessibilidade",
        pergunta: "Por que rótulos claros nos botões de tocar, pausar e avançar são importantes no app de música?",
        opcoes: [
          "Porque facilitam o uso para todas as pessoas, inclusive quem usa leitores de tela ou teclado",
          "Porque deixam a música mais alta",
          "Porque substituem o catálogo de músicas"
        ],
        correta: 0,
        explicacao: "Exato! Rótulos claros e bom contraste tornam a interface mais acessível e compreensível."
      }
    ],
    camadas: {
      tela: {
        explicacao: "O que aparece na tela: capas dos álbuns, botões de tocar e pausar e letras.",
        linguagens: [
          { id: "kotlin", funcao: "Cria telas e controles de reprodução em apps Android." },
          { id: "swift", funcao: "Cria telas e controles de reprodução em apps iPhone e iPad." }
        ],
        letramento: "Botões com nomes claros e bom contraste facilitam o uso para todas as pessoas."
      },
      acoes: {
        explicacao: "O que acontece ao clicar: troca de música, monta fila e filtra buscas.",
        linguagens: [
          { id: "javascript", funcao: "Faz a barra de tempo andar e responde na hora aos seus cliques." },
          { id: "python", funcao: "Busca a música pedida no catálogo do servidor." }
        ],
        letramento: "Cada clique em curtir ou pular informa ao sistema o que você prefere ouvir."
      },
      dados: {
        explicacao: "O que fica guardado: histórico de músicas, playlists e recomendações.",
        linguagens: [
          { id: "sql", funcao: "Guarda seu perfil, listas salvas e o catálogo de artistas." },
          { id: "python", funcao: "Analisa o que você mais ouve para sugerir novas músicas." }
        ],
        letramento: "As recomendações nascem do seu histórico de uso — vale revisar suas configurações de privacidade."
      }
    }
  },
  jogos: {
    nome: "Jogos",
    resumo: "Jogos digitais com fases, pontuação, desafios e ranking.",
    desafios: [
      {
        tema: "Linguagens • Jogos",
        pergunta: "Qual linguagem costuma ser muito usada em jogos digitais para controlar cenários, animações e regras de pontuação?",
        opcoes: ["C# / C++", "SQL apenas para fontes", "Apenas o botão de sair"],
        correta: 0,
        explicacao: "Correto! C# (muito presente na engine Unity) e C++ são amplamente usados em jogos por desempenho e controle."
      },
      {
        tema: "Linguagens • Navegador e Toque",
        pergunta: "Em jogos leves ou interfaces de jogo na web, qual linguagem ajuda a detectar cliques, teclas e toques?",
        opcoes: ["JavaScript / TypeScript", "Apenas banco de dados", "Nenhuma linguagem de programação"],
        correta: 0,
        explicacao: "Isso mesmo! JavaScript / TypeScript é essencial para interações na web e interfaces dinâmicas."
      },
      {
        tema: "Linguagens • Ranking e Progresso",
        pergunta: "Para salvar em qual fase você parou, suas conquistas e o ranking da conta, qual linguagem é clássica?",
        opcoes: ["SQL", "Apenas cor de fundo", "Swift apenas para som"],
        correta: 0,
        explicacao: "Exato! SQL organiza e consulta dados estruturados, como progresso de fases e pontuações."
      },
      {
        tema: "Camadas do App",
        pergunta: "Se o jogo valida se uma jogada é válida e soma pontos ao acertar, em qual camada isso ocorre?",
        opcoes: ["1. Tela e Visual", "2. Regras e Ações", "3. Dados e Bastidores"],
        correta: 1,
        explicacao: "Correto! Regras ('se acertar, ganha ponto') e resposta a jogadas ficam em Regras e Ações."
      },
      {
        tema: "Letramento Digital",
        pergunta: "O que vale desconfiar ao instalar um jogo gratuito que pede acesso a contatos ou localização?",
        opcoes: [
          "Permissões que não têm relação com a função do jogo",
          "O fato de o jogo ter placar",
          "Ter botão de pausar a partida"
        ],
        correta: 0,
        explicacao: "Muito bem! Avaliar se a permissão faz sentido para o app é uma atitude importante de segurança digital."
      },
      {
        tema: "Design Inclusivo",
        pergunta: "Por que um jogo não deve depender apenas de cores para diferenciar peças ou alertas?",
        opcoes: [
          "Para não prejudicar pessoas com daltonismo ou baixa visão",
          "Porque cores deixam o jogo mais lento",
          "Porque não existem cores em jogos digitais"
        ],
        correta: 0,
        explicacao: "Exato! Combinar formas, símbolos ou textos com as cores torna o jogo mais inclusivo."
      }
    ],
    camadas: {
      tela: {
        explicacao: "O que aparece na tela: cenário, peças ou personagens, placar e menus.",
        linguagens: [
          { id: "csharp", funcao: "Controla cenários, animações e interfaces em jogos." },
          { id: "javascript", funcao: "Ajuda a montar interfaces e jogos leves para navegador." }
        ],
        letramento: "Bons jogos permitem pausar e diferenciar elementos sem depender só de cor."
      },
      acoes: {
        explicacao: "O que acontece ao jogar: valida jogadas, soma pontos e libera fases.",
        linguagens: [
          { id: "csharp", funcao: "Define as regras do jogo: se acertar, ganha pontos." },
          { id: "javascript", funcao: "Detecta cliques, teclas e toques na tela." }
        ],
        letramento: "Todo jogo segue regras programadas que respondem às suas escolhas."
      },
      dados: {
        explicacao: "O que fica guardado: fase atual, recordes e conquistas.",
        linguagens: [
          { id: "sql", funcao: "Salva seu progresso e o ranking de pontuação na conta." }
        ],
        letramento: "Desconfie de jogos gratuitos que pedem acesso a contatos ou localização sem motivo."
      }
    }
  },
  estudos: {
    nome: "Estudos",
    resumo: "Plataforma de aprendizagem com textos, atividades e acompanhamento.",
    desafios: [
      {
        tema: "Linguagens • Resposta Instantânea",
        pergunta: "Em uma atividade interativa que mostra se a resposta está certa na hora, qual linguagem atua na interface?",
        opcoes: ["JavaScript / TypeScript", "SQL apenas para capa", "C++ apenas para áudio"],
        correta: 0,
        explicacao: "Correto! JavaScript / TypeScript permite atualizar a tela e responder às interações na hora."
      },
      {
        tema: "Linguagens • Bastidores e Avaliação",
        pergunta: "Nos bastidores de plataformas educacionais, qual linguagem é muito usada para processar entregas e regras no servidor?",
        opcoes: ["Python", "Apenas o título da aula", "Apenas a cor do botão"],
        correta: 0,
        explicacao: "Isso mesmo! Python é muito utilizado no back-end, em automações e no processamento de dados."
      },
      {
        tema: "Linguagens • Registros",
        pergunta: "Qual linguagem é usada para guardar e consultar registros de atividades feitas, notas e histórico?",
        opcoes: ["SQL", "Apenas barra de rolagem", "Swift para teclado físico"],
        correta: 0,
        explicacao: "Exato! Bancos de dados baseados em SQL armazenam e organizam registros como entregas e notas."
      },
      {
        tema: "Camadas do App",
        pergunta: "Onde ficam exibidos os textos das aulas, enunciados das perguntas e barra de progresso?",
        opcoes: ["1. Tela e Visual", "2. Regras e Ações", "3. Dados e Bastidores"],
        correta: 0,
        explicacao: "Correto! O que aparece visivelmente para o estudante na interface pertence a Tela e Visual."
      },
      {
        tema: "Letramento Digital",
        pergunta: "Qual atitude ajuda mais no aprendizado ao errar uma questão em um app de estudos?",
        opcoes: [
          "Ler a explicação do erro para entender o conceito",
          "Sair clicando aleatoriamente sem ler",
          "Emprestar a senha da conta escolar"
        ],
        correta: 0,
        explicacao: "Muito bem! Compreender o erro e proteger a senha da conta são pilares do letramento digital."
      },
      {
        tema: "Foco e Leitura",
        pergunta: "Como um layout limpo e com opção de Texto Maior ajuda nos estudos?",
        opcoes: [
          "Reduz distrações e facilita a leitura de enunciados longos ou em telas menores",
          "Apaga as perguntas da tela",
          "Impede o uso do teclado"
        ],
        correta: 0,
        explicacao: "Exato! Boa organização visual e tipografia legível favorecem a concentração e a leitura."
      }
    ],
    camadas: {
      tela: {
        explicacao: "O que aparece na tela: aulas, perguntas, botões de envio e barra de progresso.",
        linguagens: [
          { id: "javascript", funcao: "Organiza telas interativas e respostas em apps web e mobile." },
          { id: "kotlin", funcao: "Monta interfaces nativas de estudo no Android." }
        ],
        letramento: "Um layout limpo ajuda a focar no enunciado sem distrações."
      },
      acoes: {
        explicacao: "O que acontece ao responder: corrige questões e mostra o resultado.",
        linguagens: [
          { id: "javascript", funcao: "Mostra se a resposta está certa na hora, sem recarregar a tela." },
          { id: "python", funcao: "Processa entregas e regras de avaliação no servidor." }
        ],
        letramento: "Ler a explicação do erro ajuda mais do que apenas tentar acertar no chute."
      },
      dados: {
        explicacao: "O que fica guardado: atividades feitas, notas e histórico da turma.",
        linguagens: [
          { id: "sql", funcao: "Armazena registros de alunos, entregas e desempenho." }
        ],
        letramento: "Dados escolares acompanham sua evolução e exigem cuidado com senha e privacidade."
      }
    }
  },
  clima: {
    nome: "Previsão do Tempo",
    resumo: "Aplicativo meteorológico com temperatura, chance de chuva e alertas.",
    desafios: [
      {
        tema: "Linguagens • Cálculos e Clima",
        pergunta: "Qual linguagem é muito usada em análises de dados e cálculos meteorológicos nos bastidores?",
        opcoes: ["Python", "Apenas ícone de nuvem", "HTML sem lógica"],
        correta: 0,
        explicacao: "Correto! Python é amplamente utilizado para processar cálculos e analisar dados numéricos."
      },
      {
        tema: "Linguagens • Gráficos e Horários",
        pergunta: "Quando você muda o dia ou horário no app de clima e o gráfico atualiza na tela, qual linguagem ajuda nisso?",
        opcoes: ["JavaScript / TypeScript", "SQL para desenhar nuvem", "Apenas o vidro da tela"],
        correta: 0,
        explicacao: "Isso mesmo! JavaScript / TypeScript atualiza elementos e gráficos interativos na interface."
      },
      {
        tema: "Linguagens • Histórico Climático",
        pergunta: "Onde ficam guardadas medições registradas por cidade, data e horário para consulta?",
        opcoes: ["Em bancos de dados consultados via SQL", "No botão de volume", "Na capa do app"],
        correta: 0,
        explicacao: "Exato! Dados estruturados por cidade, data e horário são organizados em bancos de dados (SQL)."
      },
      {
        tema: "Camadas do App",
        pergunta: "Exibir a temperatura, alertas visuais e previsão por hora na tela do Android ou iOS pertence a qual camada?",
        opcoes: ["1. Tela e Visual", "2. Regras e Ações", "3. Dados e Bastidores"],
        correta: 0,
        explicacao: "Correto! A exibição visual dos cartões, textos e alertas fica em Tela e Visual."
      },
      {
        tema: "Leitura Crítica de Dados",
        pergunta: "O que significa '70% de chance de chuva' ao ler a previsão do tempo?",
        opcoes: [
          "Uma estimativa probabilística baseada em dados e modelos, não certeza absoluta em todo lugar",
          "Que vai chover o dia inteiro sem parar em toda rua",
          "Que o número nunca pode mudar"
        ],
        correta: 0,
        explicacao: "Muito bem! Probabilidade indica estimativa, não garantia absoluta."
      },
      {
        tema: "Letramento Digital",
        pergunta: "Qual é um bom hábito ao consultar informações de clima e alertas em aplicativos?",
        opcoes: [
          "Verificar a origem/órgão oficial dos dados e observar horários e números",
          "Confiar apenas no desenho sem ler o horário",
          "Ignorar a fonte da informação"
        ],
        correta: 0,
        explicacao: "Exato! Checar a fonte e ler os números com atenção evita mal-entendidos."
      }
    ],
    camadas: {
      tela: {
        explicacao: "O que aparece na tela: temperatura, ícones de sol ou chuva e previsão por hora.",
        linguagens: [
          { id: "kotlin", funcao: "Exibe cartões e notificações de alerta no Android." },
          { id: "swift", funcao: "Exibe cartões e notificações de alerta no iOS." }
        ],
        letramento: "Além dos ícones, observe os horários e números para entender a previsão."
      },
      acoes: {
        explicacao: "O que acontece nos cálculos: atualiza medições e estima chance de chuva.",
        linguagens: [
          { id: "python", funcao: "Roda cálculos que estimam o clima das próximas horas." },
          { id: "javascript", funcao: "Atualiza gráficos quando você muda o dia ou horário." }
        ],
        letramento: "70 por cento de chance de chuva indica probabilidade estimada, não certeza absoluta em toda rua."
      },
      dados: {
        explicacao: "O que fica guardado: medições de estações, satélites e cidades favoritas.",
        linguagens: [
          { id: "sql", funcao: "Guarda medições por cidade, data e horário." },
          { id: "python", funcao: "Analisa dados climáticos históricos para comparação." }
        ],
        letramento: "Verifique sempre qual órgão oficial fornece os dados do aplicativo."
      }
    }
  },
  mapas: {
    nome: "Mapas e Rotas",
    resumo: "Aplicativo de localização para traçar caminhos e estimar tempo de chegada.",
    desafios: [
      {
        tema: "Linguagens • Cálculo de Rotas",
        pergunta: "Qual linguagem pode ser usada para calcular rapidamente trajetos ou partes de alto desempenho no sistema?",
        opcoes: ["C# / C++", "Apenas o nome da rua", "SQL apenas para cores"],
        correta: 0,
        explicacao: "Correto! Linguagens como C# e C++ são conhecidas pelo alto desempenho em cálculos."
      },
      {
        tema: "Linguagens • Trânsito e Dados",
        pergunta: "Para analisar dados de trânsito e identificar horários de pico nos bastidores, qual linguagem se destaca?",
        opcoes: ["Python", "Botão de zoom apenas", "Apenas ícone de alfinete"],
        correta: 0,
        explicacao: "Isso mesmo! Python é muito utilizado para analisar grandes volumes de dados e padrões."
      },
      {
        tema: "Linguagens • Endereços Salvos",
        pergunta: "Onde ficam armazenados endereços favoritos e linhas de transporte para consulta rápida?",
        opcoes: ["Em bancos de dados (SQL)", "No brilho da tela", "Na tecla Esc"],
        correta: 0,
        explicacao: "Exato! Endereços salvos e informações estruturadas ficam armazenados em bancos de dados."
      },
      {
        tema: "Camadas do App",
        pergunta: "Comparar caminhos possíveis e calcular o tempo estimado de chegada fica em qual camada?",
        opcoes: ["1. Tela e Visual", "2. Regras e Ações", "3. Dados e Bastidores"],
        correta: 1,
        explicacao: "Correto! O processamento da rota e a estimativa de chegada acontecem em Regras e Ações."
      },
      {
        tema: "Privacidade e GPS",
        pergunta: "Qual cuidado de privacidade é recomendado ao usar aplicativos de mapas e rotas?",
        opcoes: [
          "Permitir acesso à localização apenas enquanto usa o app",
          "Deixar GPS liberado para tudo sem revisar",
          "Nunca conferir o nome da rua"
        ],
        correta: 0,
        explicacao: "Muito bem! Localização é um dado sensível e merece controle consciente de permissões."
      },
      {
        tema: "Senso Crítico na Rua",
        pergunta: "Por que o tempo de chegada no app de mapas deve ser tratado como estimativa?",
        opcoes: [
          "Porque trânsito, semáforos e vias podem mudar — é preciso olhar a sinalização real",
          "Porque o app nunca calcula distâncias",
          "Porque mapas não mostram ruas"
        ],
        correta: 0,
        explicacao: "Exato! Estimativas ajudam no planejamento, mas a atenção à via e à sinalização é indispensável."
      }
    ],
    camadas: {
      tela: {
        explicacao: "O que aparece na tela: mapa, pontos de parada e campos de origem e destino.",
        linguagens: [
          { id: "kotlin", funcao: "Desenha o mapa e rotas no Android." },
          { id: "swift", funcao: "Desenha o mapa e rotas no iOS." }
        ],
        letramento: "Rotas claras usam nomes de ruas e textos, não apenas linhas coloridas."
      },
      acoes: {
        explicacao: "O que acontece ao traçar rota: compara caminhos e calcula o tempo estimado.",
        linguagens: [
          { id: "csharp", funcao: "Calcula rapidamente qual trajeto é mais curto." },
          { id: "javascript", funcao: "Atualiza a posição e o trajeto na tela em tempo real." }
        ],
        letramento: "Tempo de chegada é uma estimativa — sempre observe a sinalização real da rua."
      },
      dados: {
        explicacao: "O que fica guardado: endereços salvos, histórico de viagens e GPS.",
        linguagens: [
          { id: "sql", funcao: "Armazena endereços favoritos e linhas de transporte." },
          { id: "python", funcao: "Analisa dados de trânsito para identificar horários de pico." }
        ],
        letramento: "Localização é um dado sensível: permita o GPS apenas enquanto estiver usando o app."
      }
    }
  }
};

let appAtual = "musica";
let camadaAtual = "tela";
let indicePerguntaAtual = 0;
let acertosPorApp = {
  musica: new Set(),
  jogos: new Set(),
  estudos: new Set(),
  clima: new Set(),
  mapas: new Set()
};
let audioAtivo = false;
let linguagemModalAtual = null;
let ultimoBotaoFocado = null;

const listaAppsEl = document.getElementById("lista-apps");
const tituloAppEl = document.getElementById("titulo-app");
const resumoAppEl = document.getElementById("resumo-app");
const abasBtn = document.querySelectorAll(".aba-btn");
const explicacaoCamadaEl = document.getElementById("explicacao-camada");
const gridLinguagensEl = document.getElementById("grid-linguagens");
const gridPrincipaisEl = document.getElementById("grid-principais");
const textoLetramentoEl = document.getElementById("texto-letramento");
const btnLeituraEl = document.getElementById("btn-leitura");
const btnAudioEl = document.getElementById("btn-audio");

const placarQuizEl = document.getElementById("placar-quiz");
const tagTemaQuizEl = document.getElementById("tag-tema-quiz");
const perguntaDesafioEl = document.getElementById("pergunta-desafio");
const contadorDesafioEl = document.getElementById("contador-desafio");
const opcoesDesafioEl = document.getElementById("opcoes-desafio");
const feedbackDesafioEl = document.getElementById("feedback-desafio");
const btnPerguntaAnteriorEl = document.getElementById("btn-pergunta-anterior");
const btnProximaPerguntaEl = document.getElementById("btn-proxima-pergunta");

const modalEl = document.getElementById("modal-linguagem");
const modalMidiaEl = document.getElementById("modal-midia");
const modalTituloEl = document.getElementById("modal-titulo");
const modalDescImgEl = document.getElementById("modal-desc-img");
const modalHistoriaEl = document.getElementById("modal-historia");
const modalParaQueServeEl = document.getElementById("modal-para-que-serve");
const btnAudioModalEl = document.getElementById("btn-audio-modal");
const btnFecharModalEl = document.getElementById("btn-fechar-modal");

function falarTexto(texto) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 1.0;
  window.speechSynthesis.speak(fala);
}

function pararFala() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function narrarTelaAtual() {
  const app = dadosApps[appAtual];
  const camada = app.camadas[camadaAtual];
  const listaLangs = camada.linguagens
    .map((item) => `${linguagensInfo[item.id].nome}: ${item.funcao}`)
    .join(" ");

  const roteiro = `Aplicativo ${app.nome}. ${app.resumo} ${nomesCamadas[camadaAtual]}. ${camada.explicacao} Linguagens nesta camada: ${listaLangs} Atenção no uso digital: ${camada.letramento}`;
  falarTexto(roteiro);
}

btnAudioEl.addEventListener("click", () => {
  audioAtivo = !audioAtivo;
  btnAudioEl.setAttribute("aria-pressed", String(audioAtivo));
  btnAudioEl.textContent = audioAtivo ? "Audiodescrição: On" : "Audiodescrição: Off";

  if (audioAtivo) {
    narrarTelaAtual();
  } else {
    pararFala();
  }
});

btnLeituraEl.addEventListener("click", () => {
  const ativado = document.body.classList.toggle("modo-leitura");
  btnLeituraEl.setAttribute("aria-pressed", String(ativo));
  btnLeituraEl.textContent = ativado ? "Texto Maior: On" : "Texto Maior: Off";
});

function montarMenuApps() {
  listaAppsEl.innerHTML = "";
  Object.entries(dadosApps).forEach(([chave, app]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-app";
    btn.textContent = app.nome;
    btn.setAttribute("aria-pressed", String(chave === appAtual));

    btn.addEventListener("click", () => {
      appAtual = chave;
      indicePerguntaAtual = 0;
      atualizarTela();
      if (audioAtivo) narrarTelaAtual();
    });

    listaAppsEl.appendChild(btn);
  });
}

function renderizarImagem(lang) {
  if (lang.imagem && lang.imagem.trim() !== "") {
    return `
      <img
        src="${lang.imagem}"
        alt="${lang.descricaoImagem}"
        class="img-lang"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"
      />
      <span class="sigla-lang" style="display:none;" aria-hidden="true">${lang.sigla}</span>
    `;
  }
  return `<span class="sigla-lang" aria-hidden="true">${lang.sigla}</span>`;
}

function narrarModalLinguagem(lang) {
  const texto = `Linguagem ${lang.nome}. Descrição da imagem: ${lang.descricaoImagem} História: ${lang.historia} Para que serve: ${lang.paraQueServe}`;
  falarTexto(texto);
}

function abrirModalLinguagem(lang, botaoOrigem) {
  ultimoBotaoFocado = botaoOrigem;
  linguagemModalAtual = lang;
  modalMidiaEl.innerHTML = renderizarImagem(lang);
  modalTituloEl.textContent = lang.nome;
  modalDescImgEl.textContent = lang.descricaoImagem;
  modalHistoriaEl.textContent = lang.historia;
  modalParaQueServeEl.textContent = lang.paraQueServe;
  modalEl.hidden = false;
  btnFecharModalEl.focus();

  if (audioAtivo) {
    narrarModalLinguagem(lang);
  }
}

function fecharModalLinguagem() {
  pararFala();
  modalEl.hidden = true;
  if (ultimoBotaoFocado) {
    ultimoBotaoFocado.focus();
  }
}

btnAudioModalEl.addEventListener("click", () => {
  if (linguagemModalAtual) {
    narrarModalLinguagem(linguagemModalAtual);
  }
});

btnFecharModalEl.addEventListener("click", fecharModalLinguagem);

modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) {
    fecharModalLinguagem();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalEl.hidden) {
    fecharModalLinguagem();
  }
});

function renderizarPrincipaisLinguagens() {
  gridPrincipaisEl.innerHTML = "";

  Object.entries(linguagensInfo).forEach(([chave, lang]) => {
    const cardBtn = document.createElement("button");
    cardBtn.type = "button";
    cardBtn.className = "card-lang-clicavel";
    cardBtn.setAttribute("aria-label", `${lang.nome}. Clique aqui para saber mais sobre essa linguagem`);

    cardBtn.innerHTML = `
      ${renderizarImagem(lang)}
      <h3>${lang.nome}</h3>
      <span class="instrucao-clique">Clique aqui para saber mais sobre essa linguagem</span>
    `;

    cardBtn.addEventListener("click", () => abrirModalLinguagem(lang, cardBtn));
    cardBtn.dataset.langId = chave;
    gridPrincipaisEl.appendChild(cardBtn);
  });
}

function obterDesafiosApp() {
  return dadosApps[appAtual].desafios;
}

function prepararAlternativasEmbaralhadas(desafio) {
  if (desafio._opcoesEmbaralhadas && typeof desafio._indiceCorretoEmbaralhado === "number") {
    return {
      opcoes: desafio._opcoesEmbaralhadas,
      correta: desafio._indiceCorretoEmbaralhado
    };
  }

  const itens = desafio.opcoes.map((texto, idx) => ({
    texto,
    ehCorreta: idx === desafio.correta
  }));

  for (let i = itens.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [itens[i], itens[j]] = [itens[j], itens[i]];
  }

  desafio._opcoesEmbaralhadas = itens.map((item) => item.texto);
  desafio._indiceCorretoEmbaralhado = itens.findIndex((item) => item.ehCorreta);

  return {
    opcoes: desafio._opcoesEmbaralhadas,
    correta: desafio._indiceCorretoEmbaralhado
  };
}

function atualizarPlacarQuiz() {
  const total = obterDesafiosApp().length;
  const acertos = acertosPorApp[appAtual].size;
  placarQuizEl.textContent = `Acertos: ${acertos} de ${total}`;
}

function renderizarDesafio() {
  const desafios = obterDesafiosApp();
  if (indicePerguntaAtual >= desafios.length) {
    indicePerguntaAtual = 0;
  }

  atualizarPlacarQuiz();
  const desafio = desafios[indicePerguntaAtual];
  const { opcoes, correta } = prepararAlternativasEmbaralhadas(desafio);

  tagTemaQuizEl.textContent = desafio.tema;
  contadorDesafioEl.textContent = `Pergunta ${indicePerguntaAtual + 1} de ${desafios.length}`;
  perguntaDesafioEl.textContent = desafio.pergunta;
  feedbackDesafioEl.textContent = "";
  opcoesDesafioEl.innerHTML = "";

  opcoes.forEach((opcao, indice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-opcao";
    btn.textContent = opcao;

    btn.addEventListener("click", () => {
      opcoesDesafioEl.querySelectorAll(".btn-opcao").forEach((b) => {
        b.classList.remove("selecionada-certa", "selecionada-errada");
      });

      if (indice === correta) {
        btn.classList.add("selecionada-certa");
        acertosPorApp[appAtual].add(indicePerguntaAtual);
        atualizarPlacarQuiz();
        feedbackDesafioEl.textContent = desafio.explicacao;
      } else {
        btn.classList.add("selecionada-errada");
        feedbackDesafioEl.textContent = "Ainda não é essa. Analise o papel das linguagens, das camadas e o uso responsável do app, e tente outra opção.";
      }

      if (audioAtivo) {
        falarTexto(feedbackDesafioEl.textContent);
      }
    });

    opcoesDesafioEl.appendChild(btn);
  });
}

btnPerguntaAnteriorEl.addEventListener("click", () => {
  const total = obterDesafiosApp().length;
  indicePerguntaAtual = (indicePerguntaAtual - 1 + total) % total;
  renderizarDesafio();
  if (audioAtivo) {
    falarTexto(`${contadorDesafioEl.textContent}. ${perguntaDesafioEl.textContent}`);
  }
});

btnProximaPerguntaEl.addEventListener("click", () => {
  const total = obterDesafiosApp().length;
  indicePerguntaAtual = (indicePerguntaAtual + 1) % total;
  renderizarDesafio();
  if (audioAtivo) {
    falarTexto(`${contadorDesafioEl.textContent}. ${perguntaDesafioEl.textContent}`);
  }
});

function atualizarTela() {
  const app = dadosApps[appAtual];
  const camada = app.camadas[camadaAtual];

  tituloAppEl.textContent = app.nome;
  resumoAppEl.textContent = app.resumo;
  explicacaoCamadaEl.textContent = camada.explicacao;
  textoLetramentoEl.textContent = camada.letramento;

  listaAppsEl.querySelectorAll(".btn-app").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.textContent === app.nome));
  });

  abasBtn.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.camada === camadaAtual));
  });

  gridLinguagensEl.innerHTML = camada.linguagens
    .map((item) => {
      const lang = linguagensInfo[item.id];
      return `
        <article class="card-lang">
          <div class="topo-lang">
            ${renderizarImagem(lang)}
            <h3>${lang.nome}</h3>
          </div>
          <p>${item.funcao}</p>
        </article>
      `;
    })
    .join("");

  renderizarDesafio();
}

abasBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    camadaAtual = btn.dataset.camada;
    atualizarTela();
    if (audioAtivo) narrarTelaAtual();
  });
});

montarMenuApps();
renderizarPrincipaisLinguagens();
atualizarTela();