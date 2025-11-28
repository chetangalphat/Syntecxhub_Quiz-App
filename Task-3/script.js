const questions = {
  html: {
    1: [
      { q: "HTML stands for?", o: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlink Text Management"], a: 0 },
      { q: "Which tag is for paragraphs?", o: ["&lt;p&gt;", "&lt;h1&gt;", "&lt;div&gt;"], a: 0 },
      { q: "Which tag inserts a line break?", o: ["&lt;br&gt;", "&lt;lb&gt;", "&lt;break&gt;"], a: 0 },
      { q: "Image tag uses which attribute?", o: ["src", "link", "ref"], a: 0 },
      { q: "HTML is ___?", o: ["Markup Language", "Programming Language", "Database"], a: 0 }
    ],
    2: [
      { q: "Which tag defines a table row?", o: ["&lt;tr&gt;", "&lt;td&gt;", "&lt;th&gt;"], a: 0 },
      { q: "Which tag defines list items?", o: ["&lt;li&gt;", "&lt;ul&gt;", "&lt;ol&gt;"], a: 0 },
      { q: "Which attribute gives tooltip?", o: ["title", "hover", "tooltip"], a: 0 },
      { q: "HTML5 introduced?", o: ["&lt;audio&gt;", "&lt;style&gt;", "&lt;blink&gt;"], a: 0 },
      { q: "Default display of &lt;div&gt;?", o: ["Block", "Inline", "Flex"], a: 0 }
    ]
  },

  css: {
    1: [
      { q: "CSS stands for?", o: ["Cascading Style Sheets", "Creative Style System", "Colorful Style Setup"], a: 0 },
      { q: "Which property changes text color?", o: ["color", "text-color", "font-color"], a: 0 },
      { q: "Which property makes text bold?", o: ["font-weight", "bold", "font-bold"], a: 0 },
      { q: "Border color is set by?", o: ["border-color", "border", "outline"], a: 0 },
      { q: "Which selects all elements?", o: ["*", "all", "body"], a: 0 }
    ],
    2: [
      { q: "Flexbox main axis controlled by?", o: ["flex-direction", "align-items", "justify-content"], a: 0 },
      { q: "Position absolute is relative to?", o: ["Nearest positioned parent", "Body", "Viewport"], a: 0 },
      { q: "To center text?", o: ["text-align", "align", "center"], a: 0 },
      { q: "Padding gives space?", o: ["Inside element", "Outside", "Between borders"], a: 0 },
      { q: "Which makes rounded corners?", o: ["border-radius", "border-round", "radius"], a: 0 }
    ]
  },

  js: {
    1: [
      { q: "JS is ___ language?", o: ["Scripting", "Compiled", "Markup"], a: 0 },
      { q: "Which writes output?", o: ["console.log()", "print()", "write()"], a: 0 },
      { q: "Array stored in?", o: ["[]", "{}", "()"], a: 0 },
      { q: "Equality check?", o: ["==", "=", "!="], a: 0 },
      { q: "Which is NOT JS datatype?", o: ["Character", "Number", "String"], a: 0 }
    ],
    2: [
      { q: "Function defined by?", o: ["function()", "def()", "fun()"], a: 0 },
      { q: "DOM stands for?", o: ["Document Object Model", "Data Object Mode", "Desktop Oriented Model"], a: 0 },
      { q: "Which adds element in array?", o: ["push()", "add()", "insert()"], a: 0 },
      { q: "Which is loop?", o: ["for", "loop", "iterate"], a: 0 },
      { q: "Strict equality?", o: ["===", "==", "="], a: 0 }
    ]
  }
};

let category = "";
let level = "";
let index = 0;
let scoreCount = 0;
let currentQuestions = [];
let selectedAnswer = null;

function selectCategory(cat) {
  category = cat;
  document.getElementById("category-screen").classList.add("hidden");
  document.getElementById("level-screen").classList.remove("hidden");

  document.getElementById("level-title").innerText = "Category: " + cat.toUpperCase();
}

function startLevel(lvl) {
  level = lvl;
  currentQuestions = questions[category][level];
  index = 0;
  scoreCount = 0;

  document.getElementById("level-screen").classList.add("hidden");
  document.getElementById("quiz-screen").classList.remove("hidden");

  loadQuestion();
}

function loadQuestion() {
  const q = currentQuestions[index];
  document.getElementById("question-text").innerHTML = q.q;

  let optHTML = "";
  q.o.forEach((opt, i) => {
    optHTML += `<div class="option" onclick="selectOption(this, ${i})">${opt}</div>`;
  });

  document.getElementById("options").innerHTML = optHTML;
  selectedAnswer = null;
}

function selectOption(element, idx) {
  selectedAnswer = idx;

  document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
  element.classList.add("selected");
}

function nextQuestion() {
  if (selectedAnswer === null) {
    alert("Please select an answer!");
    return;
  }

  if (selectedAnswer === currentQuestions[index].a) {
    scoreCount++;
  }

  index++;

  if (index < currentQuestions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");
  document.getElementById("score").innerText = scoreCount;
}

function restart() {
  document.getElementById("result-screen").classList.add("hidden");
  document.getElementById("category-screen").classList.remove("hidden");
}
