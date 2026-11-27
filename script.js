const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  menuToggle.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Открыть меню');
  menuToggle.textContent = '☰';
}));

const questForm = document.querySelector('#quest-form');
questForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const skill = document.querySelector('#skill-select').value;
  const format = document.querySelector('#format-select').value;
  const result = document.querySelector('#quest-result');
  result.innerHTML = `<strong>Твоя миссия:</strong> пройди ${format}, чтобы развить ${skill}. В конце запиши одно решение, которое применишь в ближайшей рабочей ситуации.`;
});

const questions = [
  {
    question: 'Что отличает осмысленную геймификацию от простого начисле��ия баллов?',
    answers: ['Связь игровых элементов с учебной целью и нужным поведением', 'Чем больше наград, тем лучше', 'Обязательная таблица лидеров для всех участников'],
    correct: 0,
    note: 'Игровая механика полезна, когда помогает практиковать целевую компетенцию.'
  },
  {
    question: 'Какая механика лучше помогает безопасно отработать сложный разговор с клиентом?',
    answers: ['Значок за просмотр презентации', 'Ролевая симуляция с разбором решений', 'Общий рейтинг скорости прохождения'],
    correct: 1,
    note: 'Симуляция позволяет попробовать разные стратегии и получить обратную связь без риска.'
  },
  {
    question: 'Что важно сделать после учебной игровой миссии?',
    answers: ['Сразу перейти к следующему уровню', 'Сравнить всех участников в рейтинге', 'Обсудить опыт и выбрать действие для реальной работы'],
    correct: 2,
    note: 'Рефлексия помогает перенести опыт из игры в рабочую практику.'
  }
];
let questionIndex = 0;
let score = 0;
const questionNode = document.querySelector('#quiz-question');
const optionsNode = document.querySelector('#quiz-options');
const feedbackNode = document.querySelector('#quiz-feedback');
const nextButton = document.querySelector('#quiz-next');
const countNode = document.querySelector('#quiz-count');
const progressBar = document.querySelector('#quiz-progress-bar');

function renderQuestion() {
  const item = questions[questionIndex];
  countNode.textContent = `ВОПРОС ${String(questionIndex + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
  progressBar.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  questionNode.textContent = item.question;
  feedbackNode.textContent = '';
  nextButton.hidden = true;
  optionsNode.innerHTML = '';
  item.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'quiz-option';
    button.type = 'button';
    button.textContent = answer;
    button.addEventListener('click', () => selectAnswer(index));
    optionsNode.append(button);
  });
}

function selectAnswer(selected) {
  const item = questions[questionIndex];
  const buttons = [...optionsNode.querySelectorAll('button')];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add('correct');
    else if (index === selected) button.classList.add('incorrect');
  });
  if (selected === item.correct) score++;
  feedbackNode.textContent = `${selected === item.correct ? 'Верно! ' : 'Не совсем. '}${item.note}`;
  nextButton.hidden = false;
  nextButton.textContent = questionIndex === questions.length - 1 ? 'Показать результат →' : 'Следующий вопрос →';
}

nextButton.addEventListener('click', () => {
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
    return;
  }
  const message = score === questions.length ? 'Отличный результат — ты видишь за игровыми элементами учебную цель!' : `Правильных ответов: ${score} из ${questions.length}. Вернись к методам и попробуй ещё раз.`;
  questionNode.textContent = 'Квест завершён!';
  optionsNode.innerHTML = `<p class="quiz-feedback">${message}</p>`;
  feedbackNode.textContent = '';
  nextButton.hidden = false;
  nextButton.textContent = 'Пройти ещё раз ↻';
  nextButton.onclick = () => {
    questionIndex = 0;
    score = 0;
    nextButton.onclick = null;
    renderQuestion();
  };
});
renderQuestion();
