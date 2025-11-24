let questions =[
  { q: "Who is BTS leader?", options: ["Jungkook💜", "RM💙"], answer: 1 },
  { q: "Is BTS a K-pop band?", options: ["Yes", "No"], answer: 0 },
  { q: "How many members are in BTS?", options: ["7", "8"], answer: 0 },
  { q: "Is Jimin youngest member?", options: ["Yes", "No"], answer: 1 },
  { q: "Did BTS win Grammy?", options: ["No", "Yes"], answer: 0 }
];

let index = 0;
let score = 0;
let questionLocked = false;

function startQuiz() {
  document.getElementById("first-page").classList.add("hide");
  document.getElementById("second-page").classList.remove("hide");
  loadQuestion();
}

function loadQuestion() {
questionLocked = false;
  let q = questions[index];
  document.getElementById("question-text").innerHTML = q.q;
  
  let optionsDiv = document.getElementById("options-area");
  optionsDiv.innerHTML = ""; 

  for (let i = 0; i < q.options.length; i++) {
    let btn = document.createElement("button");
    btn.innerHTML = q.options[i];
    btn.classList.add("option-btn");

    btn.onclick = function () {
      checkAnswer(i, btn);
    };

    optionsDiv.appendChild(btn);
  }
}

function checkAnswer(selected, btn) {
    if (questionLocked) return;  
  questionLocked = true;
  if (selected === questions[index].answer) {
    score++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
  }

  document.getElementById("next-btn").classList.remove("hide");
}

function nextQuestion() {
  index++;
  document.getElementById("next-btn").classList.add("hide");

  if (index < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("second-page").classList.add("hide");
  document.getElementById("third-page").classList.remove("hide");
  
  document.getElementById("score-output").innerHTML =
    "Your Score: " + score + " / " + questions.length;

  if (score >= 3) {
    document.getElementById("message").innerHTML = "Great job! 🎉💜";
  } else {
    document.getElementById("message").innerHTML = "😶BTS is a world-renowned band, but anyway, try again! 💪";
  }
}
