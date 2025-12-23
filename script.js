const questions = [
  // Perguntas fáceis
  {
    "question": "Mamãe tinha 5 maçãs e deu 2 para a vovó. Com quantas maçãs ficou?",
    "answers": [
      { "text": "3", "correct": true },
      { "text": "2", "correct": false },
      { "text": "5", "correct": false },
      { "text": "1", "correct": false }
    ],
    "calculation": "5 - 2 = 3.",
    "level": "easy"
  },
  {
    "question": "Vovó tinha 8 flores e colocou 3 no vaso. Quantas sobraram?",
    "answers": [
      { "text": "5", "correct": true },
      { "text": "3", "correct": false },
      { "text": "8", "correct": false },
      { "text": "2", "correct": false }
    ],
    "calculation": "8 - 3 = 5.",
    "level": "easy"
  },
  {
    "question": "Titio comprou 6 pães e comeu 4. Quantos restaram?",
    "answers": [
      { "text": "2", "correct": true },
      { "text": "4", "correct": false },
      { "text": "6", "correct": false },
      { "text": "1", "correct": false }
    ],
    "calculation": "6 - 4 = 2.",
    "level": "easy"
  },
  {
    "question": "Priminha tinha 9 balas e deu 5 para mamãe. Quantas ficaram?",
    "answers": [
      { "text": "4", "correct": true },
      { "text": "5", "correct": false },
      { "text": "9", "correct": false },
      { "text": "3", "correct": false }
    ],
    "calculation": "9 - 5 = 4.",
    "level": "easy"
  },
  {
    "question": "Mamãe tinha 7 ovos e usou 2 no bolo. Quantos sobraram?",
    "answers": [
      { "text": "5", "correct": true },
      { "text": "2", "correct": false },
      { "text": "7", "correct": false },
      { "text": "4", "correct": false }
    ],
    "calculation": "7 - 2 = 5.",
    "level": "easy"
  },
  {
    "question": "Vovó tinha 10 bananas e deu 6 para o titio. Quantas sobraram?",
    "answers": [
      { "text": "4", "correct": true },
      { "text": "6", "correct": false },
      { "text": "10", "correct": false },
      { "text": "3", "correct": false }
    ],
    "calculation": "10 - 6 = 4.",
    "level": "easy"
  },
  {
    "question": "Titio tinha 12 figurinhas e perdeu 2. Quantas ficaram?",
    "answers": [
      { "text": "10", "correct": true },
      { "text": "12", "correct": false },
      { "text": "2", "correct": false },
      { "text": "8", "correct": false }
    ],
    "calculation": "12 - 2 = 10.",
    "level": "easy"
  },
  {
    "question": "Mamãe tinha 15 chocolates e comeu 5. Quantos sobraram?",
    "answers": [
      { "text": "10", "correct": true },
      { "text": "5", "correct": false },
      { "text": "15", "correct": false },
      { "text": "8", "correct": false }
    ],
    "calculation": "15 - 5 = 10.",
    "level": "easy"
  },
  {
    "question": "Vovó tinha 20 reais e gastou 10 no mercado. Com quanto ficou?",
    "answers": [
      { "text": "10", "correct": true },
      { "text": "20", "correct": false },
      { "text": "5", "correct": false },
      { "text": "15", "correct": false }
    ],
    "calculation": "20 - 10 = 10.",
    "level": "easy"
  },
  {
    "question": "Titio tinha 18 laranjas e deu 8 para mamãe. Quantas sobraram?",
    "answers": [
      { "text": "10", "correct": true },
      { "text": "8", "correct": false },
      { "text": "18", "correct": false },
      { "text": "12", "correct": false }
    ],
    "calculation": "18 - 8 = 10.",
    "level": "easy"
  },
  // Perguntas difíceis
  {
    "question": "Mamãe comprou 35 balas e deu 10 para a priminha. Quantas sobraram?",
    "answers": [
      { "text": "25", "correct": true },
      { "text": "10", "correct": false },
      { "text": "20", "correct": false },
      { "text": "30", "correct": false }
    ],
    "calculation": "35 - 10 = 25.",
    "level": "hard"
  },
  {
    "question": "Vovó tinha 40 ovos e usou 15 para fazer bolos. Quantos sobraram?",
    "answers": [
      { "text": "25", "correct": true },
      { "text": "15", "correct": false },
      { "text": "20", "correct": false },
      { "text": "30", "correct": false }
    ],
    "calculation": "40 - 15 = 25.",
    "level": "hard"
  },
  {
    "question": "Titio tinha 50 reais e gastou 35 no mercado. Com quanto ficou?",
    "answers": [
      { "text": "15", "correct": true },
      { "text": "35", "correct": false },
      { "text": "20", "correct": false },
      { "text": "10", "correct": false }
    ],
    "calculation": "50 - 35 = 15.",
    "level": "hard"
  },
  {
    "question": "Mamãe tinha 60 figurinhas e deu 30 para a priminha. Quantas sobraram?",
    "answers": [
      { "text": "30", "correct": true },
      { "text": "20", "correct": false },
      { "text": "40", "correct": false },
      { "text": "25", "correct": false }
    ],
    "calculation": "60 - 30 = 30.",
    "level": "hard"
  },
  {
    "question": "Vovó tinha 70 balas e comeu 25. Quantas sobraram?",
    "answers": [
      { "text": "45", "correct": true },
      { "text": "25", "correct": false },
      { "text": "50", "correct": false },
      { "text": "40", "correct": false }
    ],
    "calculation": "70 - 25 = 45.",
    "level": "hard"
  },
  {
    "question": "Titio tinha 80 laranjas e deu 50 para mamãe. Quantas sobraram?",
    "answers": [
      { "text": "30", "correct": true },
      { "text": "50", "correct": false },
      { "text": "40", "correct": false },
      { "text": "20", "correct": false }
    ],
    "calculation": "80 - 50 = 30.",
    "level": "hard"
  },
  {
    "question": "Mamãe tinha 90 chocolates e comeu 60. Quantos sobraram?",
    "answers": [
      { "text": "30", "correct": true },
      { "text": "60", "correct": false },
      { "text": "20", "correct": false },
      { "text": "40", "correct": false }
    ],
    "calculation": "90 - 60 = 30.",
    "level": "hard"
  },
  {
    "question": "Vovó tinha 100 reais e gastou 70 no mercado. Com quanto ficou?",
    "answers": [
      { "text": "30", "correct": true },
      { "text": "70", "correct": false },
      { "text": "20", "correct": false },
      { "text": "40", "correct": false }
    ],
    "calculation": "100 - 70 = 30.",
    "level": "hard"
  },
  {
    "question": "Titio tinha 120 figurinhas e perdeu 80. Quantas sobraram?",
    "answers": [
      { "text": "40", "correct": true },
      { "text": "80", "correct": false },
      { "text": "20", "correct": false },
      { "text": "30", "correct": false }
    ],
    "calculation": "120 - 80 = 40.",
    "level": "hard"
  },
  {
    "question": "Mamãe tinha 150 balas e deu 110 para a priminha. Quantas sobraram?",
    "answers": [
      { "text": "40", "correct": true },
      { "text": "110", "correct": false },
      { "text": "20", "correct": false },
      { "text": "30", "correct": false }
    ],
    "calculation": "150 - 110 = 40.",
    "level": "hard"
  }
]


const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answers');
const nextButton = document.getElementById('next-btn');
const feedbackElement = document.getElementById('feedback');
const acertoSom = document.getElementById('acerto-som');
const erroSom = document.getElementById('erro-som');

// Referências corrigidas para os elementos do placar
const correctCountElement = document.getElementById('correct-count');
const wrongCountElement = document.getElementById('wrong-count');
const counterTextElement = document.getElementById('counter-text');

const explanationBox = document.getElementById('explanation-box');
const calculationText = document.getElementById('calculation');

const difficultySelector = document.getElementById('difficulty');
const startButton = document.getElementById('start-btn');
const quizBox = document.getElementById('quiz-box');
let availableQuestions = []; // O array de questões filtradas que será usado no quiz.

let currentQuestionIndex = 0;
let correctAnswers = 0;
let wrongAnswers = 0;



// Função para embaralhar um array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// ATENÇÃO: Esta função será chamada apenas DEPOIS que a função filterQuestions() for executada.
function startQuiz() {
    // 1. Embaralha o array de questões filtrado (Fácil, Difícil ou Todas)
    shuffleArray(availableQuestions); 
    
    // 2. Zera as variáveis de controle do quiz
    currentQuestionIndex = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    
    // 3. Atualiza o placar e o contador
    updateScoreAndCounter(); 
    
    // 4. Garante que o botão "Próxima Pergunta" esteja escondido no início
    nextButton.classList.add('hide'); 
    
    // 5. Mostra a primeira questão do array filtrado
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = availableQuestions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    updateScoreAndCounter();

    const shuffledAnswers = currentQuestion.answers.sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add('hide');
    feedbackElement.innerText = '';
    explanationBox.classList.add('hide'); 
    calculationText.innerText = ''; 
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    // ESSENCIAL: Declarar a variável da pergunta atual aqui
    const currentQuestion = availableQuestions[currentQuestionIndex];
    
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";

    if (correct) {
        selectedButton.classList.add('correct');
        feedbackElement.innerText = 'Correto! 🎉';
        correctAnswers++;
        acertoSom.play();
    } else {
        selectedButton.classList.add('wrong');
        feedbackElement.innerText = 'Ops! Tente novamente. 🤔';
        wrongAnswers++;
        erroSom.play();
    }

    // NOVO: Exibe o cálculo correto
    calculationText.innerText = currentQuestion.calculation;
    explanationBox.classList.remove('hide'); // Torna a explicação visível

    updateScoreAndCounter();

    // BLOCO ÚNICO para desabilitar todos os botões e mostrar a resposta correta
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true;
    });

    // CRUCIAL: Mostrar o botão de próxima pergunta
    nextButton.classList.remove('hide');
}

// A função para atualizar o placar é a mais importante aqui.
function updateScoreAndCounter() {
    correctCountElement.innerText = `Acertos: ${correctAnswers}`;
    wrongCountElement.innerText = `Erros: ${wrongAnswers}`;
    counterTextElement.innerText = `Pergunta ${currentQuestionIndex + 1} de ${availableQuestions.length}`;
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < availableQuestions.length) {
        showQuestion();
    } else {
        questionElement.innerHTML = `Quiz finalizado! Você acertou <span style="color:#28a745;">${correctAnswers}</span> de ${availableQuestions.length} perguntas. Parabéns!`;
        resetState();
        nextButton.classList.add('hide');
    }
});

function filterQuestions() {
    const selectedLevel = difficultySelector.value;
    
    if (selectedLevel === 'all') {
        // Se 'Todas' foi selecionado, usa o array completo
        availableQuestions = [...questions]; 
    } else {
        // Filtra o array original com base no nível
        availableQuestions = questions.filter(q => q.level === selectedLevel);
    }
}

// Evento para o novo botão Começar Quiz
startButton.addEventListener('click', () => {
    filterQuestions();
    // Esconde o seletor de dificuldade e mostra o quiz
    document.getElementById('difficulty-selector').classList.add('hide-initial');
    quizBox.classList.remove('hide-initial');
    nextButton.classList.remove('hide-initial');

    startQuiz(); // Chama a função que inicia o quiz com o array filtrado
});