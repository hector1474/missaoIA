const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultados");
const caixaPrincipal = document.querySelector(".caixa-principal");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O que você acha sobre o combate ao disperdício de água?",
        alternativas: [
            "Eu prefiro focar em reduzir o tempo do meu próprio banho e fechar a torneira em casa.",
            "Eu prefiro cobrar as autoridades por melhorias no saneamento básico e contra vazamentos na cidade."
        ]
    },
    {
        enunciado: "O que você acha sobre a redução do uso do plástico?",
        alternativas: [
            "Eu prefiro carregar sempre minha própria sacola retornável e garrafa reutilizável.",
            "Eu prefiro apoiar e comprar apenas de marcar que usam embalagens 100% biodegradáveis."
        ]    
    },
    {
        enunciado: "O que você acha sobre as escolhas de alimentação?",
        alternativas: [
            "Eu prefiro reduzir o consumo de carne e priorizar alimentos vegetais na minha dieta.",
            "Eu prefiro comprar frutas e verduras de pequenos produtores locais e da estação."
        ]    
    },
    {
        enunciado: "O que você acha sobre a locomoção no dia a dia?",
        alternativas: [
            "Eu prefiro andar a pé ou de bicicleta para cuidar da saúde enquanto não poluo.",
            "EU prefiro utilizar transporte público ou caronas solidárias para otimizar o trânsito."
        ]    
    },
    {
        enunciado: "O que você acha sobre espalhar a conscientização?",
        alternativas: [
            "Eu prefiro dar exemplo em silêncio através das minhas ações práticas dentro de casa.",
            "Eu prefiro debater o assunto na internet e compartilhar informações educativas com meus amigos."
        ]    
    },
];

let atual = 0;
let perguntaAtual;

function mostraPergunta() {
    perguntaAtual = perguntas[atual];
    
}

