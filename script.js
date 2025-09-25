// Données du quiz par niveau
const quizData = {
  facile: [
    { question: "Quel os est le plus long du corps ?", options: ["Humérus", "Fémur", "Tibia"], answer: 1 },
    { question: "Quel nerf innerve le biceps ?", options: ["Radial", "Musculo-cutané", "Cubital"], answer: 1 },
    { question: "Quel muscle est impliqué dans la flexion du genou ?", options: ["Quadriceps", "Ischio-jambiers", "Triceps"], answer: 1 },
    { question: "Quel nerf passe dans le canal carpien ?", options: ["Médian", "Radial", "Cubital"], answer: 0 }
  ],
  intermediaire: [
    { question: "Quel signe est typique d'une sciatique ?", options: ["Signe de Lasègue", "Signe de Babinski", "Signe de Romberg"], answer: 0 },
    { question: "Quel test évalue l'épaule ?", options: ["Test de Neer", "Test de Léri", "Test de Lasègue"], answer: 0 },
    { question: "Quel symptôme est associé à une entorse grave ?", options: ["Douleur légère", "Instabilité articulaire", "Fièvre"], answer: 1 },
    { question: "Quel test est utilisé pour le genou ?", options: ["Test de Lachman", "Test de Neer", "Test de Babinski"], answer: 0 }
  ],
  maitre: [
    { question: "Quel traitement pour une entorse grave ?", options: ["Repos, glace, compression", "Antibiotiques", "Massage profond"], answer: 0 },
    { question: "Quel est le rôle du kiné en post-opératoire ?", options: ["Rééducation fonctionnelle", "Prescription médicale", "Chirurgie"], answer: 0 },
    { question: "Quel outil pour la proprioception ?", options: ["Plateau instable", "Tapis roulant", "Électrodes"], answer: 0 },
    { question: "Quel muscle renforcer en lombalgie ?", options: ["Abdos profonds", "Trapèze", "Quadriceps"], answer: 0 }
  ],
  cas: [
    { question: "Traitement courant pour hémiplégie ?", options: ["Rééducation motrice + stimulation", "Repos complet", "Massage relaxant"], answer: 0 },
    { question: "Traitement pour lombalgie ?", options: ["Renforcement + étirement", "Immobilisation", "Antibiotiques"], answer: 0 },
    { question: "Traitement pour sciatique ?", options: ["Décompression + mobilisation", "Antibiotiques", "Cryothérapie seule"], answer: 0 },
    { question: "Traitement pour syndrome fémoro-patellaire ?", options: ["Renforcement quadri + étirement", "Massage", "Repos total"], answer: 0 }
  ]
};

let playerName = "";
let currentLevel = "facile";
let questionIndex = 0;
let score = 0;
let questionsAnswered = 0;

function startGame() {
  playerName = document.getElementById("playerName").value;
  if (!playerName) {
    alert("Entre ton nom pour commencer !");
    return;
  }
  localStorage.setItem("playerName", playerName);
  window.location.href = "quiz.html";
}

// Quiz.html logique (à mettre dans quiz.html)
if (window.location.pathname.includes("quiz.html")) {
  const levelOrder = ["facile", "intermediaire", "maitre", "cas"];
  const questionContainer = document.createElement("div");
  document.body.appendChild(questionContainer);

  function loadQuestion() {
    const currentQuiz = quizData[currentLevel];
    const q = currentQuiz[questionIndex];
    questionContainer.innerHTML = `
      <h2>${q.question}</h2>
      ${q.options.map((opt, i) => `<button onclick="answer(${i})">${opt}</button>`).join("<br>")}
    `;
  }

  window.answer = function (selected) {
    const correct = quizData[currentLevel][questionIndex].answer;
    if (selected === correct) score++;
    questionIndex++;
    questionsAnswered++;

    if (questionIndex >= quizData[currentLevel].length) {
      const nextLevelIndex = levelOrder.indexOf(currentLevel) + 1;
      if (nextLevelIndex < levelOrder.length) {
        currentLevel = levelOrder[nextLevelIndex];
        questionIndex = 0;
      } else {
        localStorage.setItem("score", score);
        window.location.href = "result.html";
        return;
      }
    }
    loadQuestion();
  };

  loadQuestion();
}

// Résultat final (result.html)
if (window.location.pathname.includes("result.html")) {
  const name = localStorage.getItem("playerName");
  const score = localStorage.getItem("score");
  document.body.innerHTML = `
    <h1>Bravo ${name} !</h1>
    <p>Ton score final est : ${score} / 16</p>
    <audio autoplay>
      <source src="victoire8bit.mp3" type="audio/mpeg">
    </audio>
    <button onclick="window.location.href='index.html'">Rejouer</button>
  `;
}
