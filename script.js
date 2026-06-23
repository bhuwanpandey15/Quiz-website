const quizData = [
  {
    question: "Who is the Founder of google ?",
    options: ["Bill Gates", "Larry Page & Sergey Brin", "Mark Zuckerberg", "Elon Musk"],
    answer: 1
  },
  {
    question: "Which is not Programming language ?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: 2
  },
  {
    question: "What does HTML stand for ?",
    options: ["Hyper Text Markup Language", "High Text Machine Language",
      "Hyperlink and Text Mark Language", "Home Tool Markup Language"],
    answer: 0
  },
  {
    question: "Who is known as the Father of Computer ?",
    options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
    answer: 1
  },
  {
    question: "What is a protocol in computer networks ?",
    options: ["Type of software", "Set of rules for communication",
      "Hardware device", "Programming language"],
    answer: 1
  }
];


let i = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("Question").innerText = quizData[i].question;

  document.getElementById("option_1").innerText = quizData[i].options[0];
  document.getElementById("option_2").innerText = quizData[i].options[1];
  document.getElementById("option_3").innerText = quizData[i].options[2];
  document.getElementById("option_4").innerText = quizData[i].options[3];

  document.querySelectorAll(".answer").forEach(el => el.checked = false);
}

function getAnswer() {
  let selected = -1;

  document.querySelectorAll(".answer").forEach((el, index) => {
    if (el.checked) selected = index;
  });

  return selected;
}

document.getElementById("submit").addEventListener("click", function () {

  let ans = getAnswer();

  if (ans === -1) {
    alert("Select option");
    return;
  }

  if (ans === quizData[i].answer) {
    score++;
  }

  i++;

  if (i < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("Quize").innerHTML =
      `<h2>Your Score: ${score}/${quizData.length}</h2>
       <button onclick="location.reload()">Restart</button>`;
  }
});

// start quiz
loadQuestion();