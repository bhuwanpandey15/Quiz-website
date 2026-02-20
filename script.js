const quizData = [
  {
    Question: "Who is the Founder of google ?",
    Options: ["Bill Gates", "Larry Page & Sergey Brin", "Mark Zuckerberg", "Elon Musk"],
    correct: 1
  },
  {
    Question: "Which is not Programming language ?",
    Options: ["Python", "Java", "HTML", "C++"],
    correct: 2
  },
  {
    Question: "What does HTML stand for ?",
    Options: ["Hyper Text Markup Language", "High Text Machine Language",
      "Hyperlink and Text Mark Language", "Home Tool Markup Language"],
    correct: 0
  },
  {
    Question: "Who is known as the Father of Computer ?",
    Options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
    correct: 1
  },
  {
    Question: "What is a protocol in computer networks ?",
    Options: ["Type of software", "Set of rules for communication",
      "Hardware device", "Programming language"],
    correct: 1
  }
];


let i = 0, score = 0;

const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

const load = () => {
  $$("input").forEach(x => x.checked = false);

  $("Question").innerText = quizData[i].Question;

  [1, 2, 3, 4].forEach(n =>
    $(`option_${n}`).innerText = quizData[i].Options[n - 1]
  );
};




const selected = () => {
  let ans = null;
  $$(".answer").forEach((el, idx) => el.checked && (ans = idx));
  return ans;
};

$("submit").onclick = () => {

  let s = selected();
  if (s === null) return alert("Select option");

  if (s === quizData[i].correct) score++;
  i++;

  if (i < quizData.length) return load();

  $("Quize").innerHTML =
    `<h2>Score: ${score}/${quizData.length}</h2>
    <button onclick="location.reload()">Restart</button>`;
};

load();


