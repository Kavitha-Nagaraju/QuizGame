let language = null;
let currentQuestion = 0;
let score = 0;
let answers = [];
const quizData = require('./questions.js');

function renderLanguagePage() {
  document.getElementById('app').innerHTML = `
    <h2>Select Language</h2>
    <button onclick="selectLanguage('english')">English</button>
    <button onclick="selectLanguage('arabic')">Arabic</button>
    <br><br>
    <button id="nextBtn" disabled onclick="goToQuestion(0)">Next</button>
  `;
}

function selectLanguage(lang) {
  language = lang;
  document.getElementById('nextBtn').disabled = false;
}

function goToQuestion(index) {
  currentQuestion = index;
  const q = quizData[language][index];

  document.getElementById('app').innerHTML = `
    <h3>Question ${index + 1} of ${quizData[language].length}</h3>
    <p>${q.question}</p>
    ${q.options.map((opt, i) => `
      <div>
        <input type="radio" name="option" id="opt${i}" value="${i}" 
          ${answers[index] === i ? 'checked' : ''}>
        <label for="opt${i}">${opt}</label>
      </div>
    `).join('')}
    <br>
    ${index > 0 ? `<button onclick="goToQuestion(${index - 1})">Previous</button>` : ''}
    <button onclick="saveAnswerAndNext()">Next</button>
  `;
}

function saveAnswerAndNext() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) return alert('Please select an option!');

  answers[currentQuestion] = parseInt(selected.value);

  if (currentQuestion < quizData[language].length - 1) {
    goToQuestion(currentQuestion + 1);
  } else {
    calculateScore();
  }
}

function calculateScore() {
  score = answers.reduce((total, ans, i) => {
    return total + (ans === quizData[language][i].answer ? 10 : 0);
  }, 0);

  document.getElementById('app').innerHTML = `
    <h2>${score >= 60 ? 'Congratulations!' : 'Try Again!'}</h2>
    <p>Your Score: ${score}</p>
    <p>Restarting in 10 seconds...</p>
  `;

  setTimeout(() => {
    language = null;
    currentQuestion = 0;
    score = 0;
    answers = [];
    renderLanguagePage();
  }, 10000);
}

window.onload = renderLanguagePage;
