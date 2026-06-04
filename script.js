/* =========================================
   SECTION NAVIGATION
========================================= */
function showSection(sectionId) {
    const sections = document.querySelectorAll(".section");
    sections.forEach(section => section.classList.remove("active"));

    document.getElementById(sectionId).classList.add("active");
}

/* =========================================
   TENSE DATA (ALL 12 TENSES)
========================================= */
const tenses = [
  {
    title: "SIMPLE PRESENT TENSE",
    hindiTitle: "वर्तमान सामान्य काल",
    usage: "Habitual actions, daily routine, universal truth (ता है, ती है, ते हैं)",
    keywords: ["always", "usually", "daily", "often", "never"],
    structure: {
      affirmative: "Subject + Verb¹ (+ s/es) + Object",
      negative: "Subject + do/does + not + Verb¹ + Object",
      interrogative: "Do/Does + Subject + Verb¹ + Object ?",
      negativeInterrogative: "Do/Does + Subject + not + Verb¹ + Object ?"
    },
    examples: {
      affirmative: {
        en: "I play cricket.",
        hi: "मैं क्रिकेट खेलता हूँ।"
      },
      negative: {
        en: "I do not play cricket.",
        hi: "मैं क्रिकेट नहीं खेलता हूँ।"
      },
      interrogative: {
        en: "Do I play cricket?",
        hi: "क्या मैं क्रिकेट खेलता हूँ?"
      },
      negativeInterrogative: {
        en: "Do I not play cricket?",
        hi: "क्या मैं क्रिकेट नहीं खेलता हूँ?"
      }
    }
  },

  {
    title: "PRESENT CONTINUOUS TENSE",
    hindiTitle: "वर्तमान अपूर्ण काल",
    usage: "Action happening at present time (रहा है, रही है, रहे हैं)",
    keywords: ["now", "at present", "currently"],
    structure: {
      affirmative: "Subject + is/am/are + Verb¹ + ing",
      negative: "Subject + is/am/are + not + Verb¹ + ing",
      interrogative: "Is/Am/Are + Subject + Verb¹ + ing ?",
      negativeInterrogative: "Is/Am/Are + Subject + not + Verb¹ + ing ?"
    },
    examples: {
      affirmative: {
        en: "I am playing cricket.",
        hi: "मैं क्रिकेट खेल रहा हूँ।"
      },
      negative: {
        en: "I am not playing cricket.",
        hi: "मैं क्रिकेट नहीं खेल रहा हूँ।"
      },
      interrogative: {
        en: "Am I playing cricket?",
        hi: "क्या मैं क्रिकेट खेल रहा हूँ?"
      },
      negativeInterrogative: {
        en: "Am I not playing cricket?",
        hi: "क्या मैं क्रिकेट नहीं खेल रहा हूँ?"
      }
    }
  },

  {
    title: "PRESENT PERFECT TENSE",
    hindiTitle: "वर्तमान पूर्ण काल",
    usage: "Action just completed or result in present (चुका है, चुकी है, चुके हैं)",
    keywords: ["already", "just", "yet", "ever", "never"],
    structure: {
      affirmative: "Subject + has/have + Verb³",
      negative: "Subject + has/have + not + Verb³",
      interrogative: "Has/Have + Subject + Verb³ ?",
      negativeInterrogative: "Has/Have + Subject + not + Verb³ ?"
    },
    examples: {
      affirmative: {
        en: "I have finished my work.",
        hi: "मैं अपना काम कर चुका हूँ।"
      },
      negative: {
        en: "I have not finished my work.",
        hi: "मैंने अपना काम पूरा नहीं किया है।"
      },
      interrogative: {
        en: "Have I finished my work?",
        hi: "क्या मैंने अपना काम पूरा किया है?"
      },
      negativeInterrogative: {
        en: "Have I not finished my work?",
        hi: "क्या मैंने अपना काम पूरा नहीं किया है?"
      }
    }
  },

  {
    title: "PRESENT PERFECT CONTINUOUS TENSE",
    hindiTitle: "वर्तमान पूर्ण अपूर्ण काल",
    usage: "Action started in past and continuing till now (since / for)",
    keywords: ["since", "for", "how long"],
    structure: {
      affirmative: "Subject + has/have + been + Verb¹ + ing",
      negative: "Subject + has/have + not + been + Verb¹ + ing",
      interrogative: "Has/Have + Subject + been + Verb¹ + ing ?",
      negativeInterrogative: "Has/Have + Subject + not + been + Verb¹ + ing ?"
    },
    examples: {
      affirmative: {
        en: "I have been studying for two hours.",
        hi: "मैं दो घंटे से पढ़ रहा हूँ।"
      },
      negative: {
        en: "I have not been studying for two hours.",
        hi: "मैं दो घंटे से पढ़ नहीं रहा हूँ।"
      },
      interrogative: {
        en: "Have I been studying for two hours?",
        hi: "क्या मैं दो घंटे से पढ़ रहा हूँ?"
      },
      negativeInterrogative: {
        en: "Have I not been studying for two hours?",
        hi: "क्या मैं दो घंटे से पढ़ नहीं रहा हूँ?"
      }
    }
  },

  {
    title: "SIMPLE PAST TENSE",
    hindiTitle: "भूतकाल सामान्य काल",
    usage: "Completed action in the past (था, थी, थे)",
    keywords: ["yesterday", "ago", "last day"],
    structure: {
      affirmative: "Subject + Verb²",
      negative: "Subject + did not + Verb¹",
      interrogative: "Did + Subject + Verb¹ ?",
      negativeInterrogative: "Did + Subject + not + Verb¹ ?"
    },
    examples: {
      affirmative: {
        en: "I played cricket.",
        hi: "मैंने क्रिकेट खेला।"
      },
      negative: {
        en: "I did not play cricket.",
        hi: "मैंने क्रिकेट नहीं खेला।"
      },
      interrogative: {
        en: "Did I play cricket?",
        hi: "क्या मैंने क्रिकेट खेला?"
      },
      negativeInterrogative: {
        en: "Did I not play cricket?",
        hi: "क्या मैंने क्रिकेट नहीं खेला?"
      }
    }
  },

  {
    title: "PAST CONTINUOUS TENSE",
    hindiTitle: "भूतकाल अपूर्ण काल",
    usage: "Action was going on in the past (रहा था, रही थी)",
    keywords: ["while", "when"],
    structure: {
      affirmative: "Subject + was/were + Verb¹ + ing",
      negative: "Subject + was/were + not + Verb¹ + ing",
      interrogative: "Was/Were + Subject + Verb¹ + ing ?",
      negativeInterrogative: "Was/Were + Subject + not + Verb¹ + ing ?"
    },
    examples: {
      affirmative: {
        en: "I was studying.",
        hi: "मैं पढ़ रहा था।"
      },
      negative: {
        en: "I was not studying.",
        hi: "मैं पढ़ नहीं रहा था।"
      },
      interrogative: {
        en: "Was I studying?",
        hi: "क्या मैं पढ़ रहा था?"
      },
      negativeInterrogative: {
        en: "Was I not studying?",
        hi: "क्या मैं पढ़ नहीं रहा था?"
      }
    }
  },

  {
    title: "PAST PERFECT TENSE",
    hindiTitle: "भूतकाल पूर्ण काल",
    usage: "One action completed before another in the past",
    keywords: ["before", "after"],
    structure: {
      affirmative: "Subject + had + Verb³",
      negative: "Subject + had + not + Verb³",
      interrogative: "Had + Subject + Verb³ ?",
      negativeInterrogative: "Had + Subject + not + Verb³ ?"
    },
    examples: {
      affirmative: {
        en: "I had finished my work.",
        hi: "मैं अपना काम कर चुका था।"
      },
      negative: {
        en: "I had not finished my work.",
        hi: "मैंने अपना काम पूरा नहीं किया था।"
      },
      interrogative: {
        en: "Had I finished my work?",
        hi: "क्या मैंने अपना काम पूरा कर लिया था?"
      },
      negativeInterrogative: {
        en: "Had I not finished my work?",
        hi: "क्या मैंने अपना काम पूरा नहीं किया था?"
      }
    }
  },

  {
    title: "PAST PERFECT CONTINUOUS TENSE",
    hindiTitle: "भूतकाल पूर्ण अपूर्ण काल",
    usage: "Action continued for some time in the past",
    keywords: ["since", "for"],
    structure: {
      affirmative: "Subject + had + been + Verb¹ + ing",
      negative: "Subject + had + not + been + Verb¹ + ing",
      interrogative: "Had + Subject + been + Verb¹ + ing ?",
      negativeInterrogative: "Had + Subject + not + been + Verb¹ + ing ?"
    },
    examples: {
      affirmative: {
        en: "I had been working for two hours.",
        hi: "मैं दो घंटे से काम कर रहा था।"
      },
      negative: {
        en: "I had not been working for two hours.",
        hi: "मैं दो घंटे से काम नहीं कर रहा था।"
      },
      interrogative: {
        en: "Had I been working for two hours?",
        hi: "क्या मैं दो घंटे से काम कर रहा था?"
      },
      negativeInterrogative: {
        en: "Had I not been working for two hours?",
        hi: "क्या मैं दो घंटे से काम नहीं कर रहा था?"
      }
    }
  },

  {
    title: "SIMPLE FUTURE TENSE",
    hindiTitle: "भविष्य सामान्य काल",
    usage: "Action that will happen in future (गा, गी, गे)",
    keywords: ["tomorrow", "next day"],
    structure: {
      affirmative: "Subject + will + Verb¹",
      negative: "Subject + will not + Verb¹",
      interrogative: "Will + Subject + Verb¹ ?",
      negativeInterrogative: "Will + Subject + not + Verb¹ ?"
    },
    examples: {
      affirmative: {
        en: "I will play cricket.",
        hi: "मैं क्रिकेट खेलूँगा।"
      },
      negative: {
        en: "I will not play cricket.",
        hi: "मैं क्रिकेट नहीं खेलूँगा।"
      },
      interrogative: {
        en: "Will I play cricket?",
        hi: "क्या मैं क्रिकेट खेलूँगा?"
      },
      negativeInterrogative: {
        en: "Will I not play cricket?",
        hi: "क्या मैं क्रिकेट नहीं खेलूँगा?"
      }
    }
  },

  {
    title: "FUTURE CONTINUOUS TENSE",
    hindiTitle: "भविष्य अपूर्ण काल",
    usage: "Action will be going on in future",
    keywords: ["at this time tomorrow"],
    structure: {
      affirmative: "Subject + will be + Verb¹ + ing",
      negative: "Subject + will not be + Verb¹ + ing",
      interrogative: "Will + Subject + be + Verb¹ + ing ?",
      negativeInterrogative: "Will + Subject + not + be + Verb¹ + ing ?"
    },
    examples: {
      affirmative: {
        en: "I will be playing cricket.",
        hi: "मैं क्रिकेट खेल रहा होऊँगा।"
      },
      negative: {
        en: "I will not be playing cricket.",
        hi: "मैं क्रिकेट नहीं खेल रहा होऊँगा।"
      },
      interrogative: {
        en: "Will I be playing cricket?",
        hi: "क्या मैं क्रिकेट खेल रहा होऊँगा?"
      },
      negativeInterrogative: {
        en: "Will I not be playing cricket?",
        hi: "क्या मैं क्रिकेट नहीं खेल रहा होऊँगा?"
      }
    }
  },

  {
    title: "FUTURE PERFECT TENSE",
    hindiTitle: "भविष्य पूर्ण काल",
    usage: "Action will be completed before a specific time in future",
    keywords: ["by", "before"],
    structure: {
      affirmative: "Subject + will have + Verb³",
      negative: "Subject + will not have + Verb³",
      interrogative: "Will + Subject + have + Verb³ ?",
      negativeInterrogative: "Will + Subject + not + have + Verb³ ?"
    },
    examples: {
      affirmative: {
        en: "I will have finished my work.",
        hi: "मैं अपना काम पूरा कर चुका होऊँगा।"
      },
      negative: {
        en: "I will not have finished my work.",
        hi: "मैं अपना काम पूरा नहीं किया होगा।"
      },
      interrogative: {
        en: "Will I have finished my work?",
        hi: "क्या मैं अपना काम पूरा कर चुका होऊँगा?"
      },
      negativeInterrogative: {
        en: "Will I not have finished my work?",
        hi: "क्या मैं अपना काम पूरा नहीं किया होगा?"
      }
    }
  },

  {
    title: "FUTURE PERFECT CONTINUOUS TENSE",
    hindiTitle: "भविष्य पूर्ण अपूर्ण काल",
    usage: "Action will continue up to a certain time in future",
    keywords: ["since", "for"],
    structure: {
      affirmative: "Subject + will have been + Verb¹ + ing",
      negative: "Subject + will not have been + Verb¹ + ing",
      interrogative: "Will + Subject + have been + Verb¹ + ing ?",
      negativeInterrogative: "Will + Subject + not + have been + Verb¹ + ing ?"
    },
    examples: {
      affirmative: {
        en: "I will have been studying for two hours.",
        hi: "मैं दो घंटे से पढ़ रहा होऊँगा।"
      },
      negative: {
        en: "I will not have been studying for two hours.",
        hi: "मैं दो घंटे से पढ़ नहीं रहा होऊँगा।"
      },
      interrogative: {
        en: "Will I have been studying for two hours?",
        hi: "क्या मैं दो घंटे से पढ़ रहा होऊँगा?"
      },
      negativeInterrogative: {
        en: "Will I not have been studying for two hours?",
        hi: "क्या मैं दो घंटे से पढ़ नहीं रहा होऊँगा?"
      }
    }
  }
];


/* =========================================
   SELECT TENSE FUNCTION
========================================= */
function selectTense(index) {
    const tense = tenses[index];

    document.getElementById("tense-title").innerText =
        `${tense.title} (${tense.hindiTitle})`;

    document.getElementById("usage-text").innerText = tense.usage;

    document.getElementById("keywords-text").innerText =
        tense.keywords.join(", ");

    const structureEl = document.getElementById("structure-text");
    structureEl.textContent = "";
    const structureLines = [
        ["Affirmative", tense.structure.affirmative],
        ["Negative", tense.structure.negative],
        ["Interrogative", tense.structure.interrogative],
        ["Negative-Interrogative", tense.structure.negativeInterrogative]
    ];
    structureLines.forEach(([label, value], i) => {
        const b = document.createElement("b");
        b.textContent = label + ": ";
        structureEl.appendChild(b);
        structureEl.appendChild(document.createTextNode(value));
        if (i < structureLines.length - 1) structureEl.appendChild(document.createElement("br"));
    });

    const exampleEl = document.getElementById("example-text");
    exampleEl.textContent = "";
    const exampleLines = [
        ["Affirmative", tense.examples.affirmative],
        ["Negative", tense.examples.negative],
        ["Interrogative", tense.examples.interrogative],
        ["Negative-Interrogative", tense.examples.negativeInterrogative]
    ];
    exampleLines.forEach(([label, ex], i) => {
        const b = document.createElement("b");
        b.textContent = label + ": ";
        exampleEl.appendChild(b);
        exampleEl.appendChild(document.createTextNode(ex.en + " (" + ex.hi + ")"));
        if (i < exampleLines.length - 1) {
            exampleEl.appendChild(document.createElement("br"));
            exampleEl.appendChild(document.createElement("br"));
        }
    });

    document.querySelectorAll(".tense-btn")
        .forEach(btn => btn.classList.remove("active"));

    document.querySelectorAll(".tense-btn")[index]
        .classList.add("active");
}


/* =========================================
   QUIZ DATA
========================================= */
const quizQuestions = [
    {
        question: "She ___ food every day.",
        options: ["cook", "cooks", "cooked", "cooking"],
        correct: 1,
        tense: "Simple Present"
    },
    {
        question: "They ___ cricket now.",
        options: ["play", "are playing", "played", "will play"],
        correct: 1,
        tense: "Present Continuous"
    },
    {
        question: "He ___ his homework already.",
        options: ["finish", "finished", "has finished", "will finish"],
        correct: 2,
        tense: "Present Perfect"
    },
    {
        question: "I ___ for two hours.",
        options: ["study", "am studying", "have been studying", "studied"],
        correct: 2,
        tense: "Present Perfect Continuous"
    },
    {
        question: "They ___ to school yesterday.",
        options: ["go", "goes", "went", "gone"],
        correct: 2,
        tense: "Simple Past"
    },
    {
        question: "She ___ food when I called her.",
        options: ["cook", "was cooking", "cooked", "is cooking"],
        correct: 1,
        tense: "Past Continuous"
    },
    {
        question: "He ___ the work before evening.",
        options: ["has finished", "had finished", "finishes", "will finish"],
        correct: 1,
        tense: "Past Perfect"
    },
    {
        question: "We ___ English for months.",
        options: ["learn", "learned", "had been learning", "are learning"],
        correct: 2,
        tense: "Past Perfect Continuous"
    },
    {
        question: "I ___ cricket tomorrow.",
        options: ["play", "played", "will play", "am playing"],
        correct: 2,
        tense: "Simple Future"
    },
    {
        question: "She ___ food at this time tomorrow.",
        options: ["cooks", "will cook", "will be cooking", "cooked"],
        correct: 2,
        tense: "Future Continuous"
    },
    {
        question: "They ___ the work by evening.",
        options: ["finish", "will finish", "will have finished", "finished"],
        correct: 2,
        tense: "Future Perfect"
    },
    {
        question: "He ___ for two hours by 5 PM.",
        options: [
            "will study",
            "will be studying",
            "will have been studying",
            "studied"
        ],
        correct: 2,
        tense: "Future Perfect Continuous"
    }
    
];

/* =========================================
   QUIZ VARIABLES
========================================= */
let currentQuestionIndex = 0;
let selectedAnswers = [];
let quizStartTime;
let quizTimerInterval;

/* =========================================
   START QUIZ
========================================= */
function startQuiz() {
    document.getElementById("quiz-start").style.display = "none";
    document.getElementById("quiz-results").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";

    currentQuestionIndex = 0;
    selectedAnswers = [];
    quizStartTime = Date.now();

    document.getElementById("total-questions").innerText = quizQuestions.length;

    startTimer();
    loadQuestion();
}

/* =========================================
   LOAD QUESTION
========================================= */
function loadQuestion() {
    const questionData = quizQuestions[currentQuestionIndex];

    document.getElementById("current-question").innerText = currentQuestionIndex + 1;
    document.getElementById("question-text").innerText = questionData.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    questionData.options.forEach((option, index) => {
        const div = document.createElement("div");
        div.className = "option";
        div.innerText = option;

        if (selectedAnswers[currentQuestionIndex] === index) {
            div.classList.add("selected");
        }

        div.onclick = () => selectOption(index);
        optionsContainer.appendChild(div);
    });

    document.getElementById("prev-btn").disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === quizQuestions.length - 1) {
        document.getElementById("next-btn").style.display = "none";
        document.getElementById("submit-btn").style.display = "inline-block";
    } else {
        document.getElementById("next-btn").style.display = "inline-block";
        document.getElementById("submit-btn").style.display = "none";
    }
}

/* =========================================
   SELECT OPTION
========================================= */
function selectOption(index) {
    selectedAnswers[currentQuestionIndex] = index;

    document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
    document.querySelectorAll(".option")[index].classList.add("selected");
}

/* =========================================
   NEXT & PREVIOUS
========================================= */
function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

/* =========================================
   SUBMIT QUIZ
========================================= */
function submitQuiz() {
    clearInterval(quizTimerInterval);

    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("quiz-results").style.display = "block";

    let correctCount = 0;
    const resultsDetails = document.getElementById("results-details");
    resultsDetails.innerHTML = "";

    quizQuestions.forEach((q, index) => {
        const userAnswer = selectedAnswers[index];
        const isCorrect = userAnswer === q.correct;

        if (isCorrect) correctCount++;

        const div = document.createElement("div");
        div.className = `result-item ${isCorrect ? "correct" : "incorrect"}`;

        const questionP = document.createElement("p");
        questionP.className = "result-question";
        questionP.textContent = (index + 1) + ". " + q.question;
        div.appendChild(questionP);

        const userAnswerP = document.createElement("p");
        userAnswerP.className = "result-answer " + (isCorrect ? "correct" : "incorrect");
        userAnswerP.textContent = "Your Answer: " + (q.options[userAnswer] || "Not Answered");
        div.appendChild(userAnswerP);

        const correctAnswerP = document.createElement("p");
        correctAnswerP.className = "result-answer correct";
        correctAnswerP.textContent = "Correct Answer: " + q.options[q.correct];
        div.appendChild(correctAnswerP);

        resultsDetails.appendChild(div);
    });

    const percentage = Math.round((correctCount / quizQuestions.length) * 100);
    const timeTaken = Math.floor((Date.now() - quizStartTime) / 1000);

    document.getElementById("score-percentage").innerText = percentage + "%";
    document.getElementById("correct-count").innerText =
        `${correctCount} / ${quizQuestions.length}`;
    document.getElementById("time-taken").innerText = timeTaken + " seconds";
}

/* =========================================
   RETAKE QUIZ
========================================= */
function retakeQuiz() {
    startQuiz();
}

/* =========================================
   QUIZ TIMER
========================================= */
function startTimer() {
    const timerEl = document.getElementById("quiz-timer");

    quizTimerInterval = setInterval(() => {
        const seconds = Math.floor((Date.now() - quizStartTime) / 1000);
        timerEl.innerText = `⏱ ${seconds}s`;
    }, 1000);
}
/* =========================================
   PROGRESS STORAGE (localStorage)
========================================= */
function getProgressData() {
    const defaults = {
        totalQuizzes: 0,
        totalScore: 0,
        bestScore: 0,
        totalTime: 0,
        tenseStats: {}
    };

    try {
        const raw = localStorage.getItem("tenseProgress");
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return defaults;

        const data = {
            totalQuizzes: Number.isFinite(parsed.totalQuizzes) ? parsed.totalQuizzes : 0,
            totalScore: Number.isFinite(parsed.totalScore) ? parsed.totalScore : 0,
            bestScore: Number.isFinite(parsed.bestScore) ? parsed.bestScore : 0,
            totalTime: Number.isFinite(parsed.totalTime) ? parsed.totalTime : 0,
            tenseStats: {}
        };

        if (typeof parsed.tenseStats === "object" && parsed.tenseStats !== null && !Array.isArray(parsed.tenseStats)) {
            for (const key in parsed.tenseStats) {
                const stat = parsed.tenseStats[key];
                if (typeof stat === "object" && stat !== null && Number.isFinite(stat.correct) && Number.isFinite(stat.total)) {
                    data.tenseStats[String(key)] = { correct: stat.correct, total: stat.total };
                }
            }
        }

        return data;
    } catch (e) {
        return defaults;
    }
}

function saveProgressData(data) {
    localStorage.setItem("tenseProgress", JSON.stringify(data));
}

/* =========================================
   UPDATE PROGRESS AFTER QUIZ
========================================= */
function updateProgress(correctCount, totalQuestions, timeTaken) {
    const data = getProgressData();
    const percentage = Math.round((correctCount / totalQuestions) * 100);

    data.totalQuizzes += 1;
    data.totalScore += percentage;
    data.totalTime += timeTaken;

    if (percentage > data.bestScore) {
        data.bestScore = percentage;
    }

    // Tense-wise performance
    quizQuestions.forEach((q, index) => {
        if (!data.tenseStats[q.tense]) {
            data.tenseStats[q.tense] = { correct: 0, total: 0 };
        }

        data.tenseStats[q.tense].total += 1;

        if (selectedAnswers[index] === q.correct) {
            data.tenseStats[q.tense].correct += 1;
        }
    });

    saveProgressData(data);
    renderProgress();
}

/* =========================================
   RENDER PROGRESS SECTION
========================================= */
function renderProgress() {
    const data = getProgressData();

    document.getElementById("total-quizzes").innerText = data.totalQuizzes;

    const avgScore =
        data.totalQuizzes === 0
            ? 0
            : Math.round(data.totalScore / data.totalQuizzes);

    document.getElementById("average-score").innerText = avgScore + "%";
    document.getElementById("best-score").innerText = data.bestScore + "%";
    document.getElementById("total-time").innerText =
        Math.floor(data.totalTime / 60) + " min";

    const performanceContainer =
        document.getElementById("tense-performance");
    performanceContainer.innerHTML = "";

    for (let tense in data.tenseStats) {
        const stat = data.tenseStats[tense];
        const percent = Math.round((stat.correct / stat.total) * 100);

        const div = document.createElement("div");
        div.className = "performance-item";

        const h4 = document.createElement("h4");
        h4.textContent = tense;
        div.appendChild(h4);

        const barDiv = document.createElement("div");
        barDiv.className = "performance-bar";
        const fillDiv = document.createElement("div");
        fillDiv.className = "performance-fill";
        fillDiv.style.width = Math.min(Math.max(percent, 0), 100) + "%";
        barDiv.appendChild(fillDiv);
        div.appendChild(barDiv);

        const textDiv = document.createElement("div");
        textDiv.className = "performance-text";
        textDiv.textContent = percent + "% Correct";
        div.appendChild(textDiv);

        performanceContainer.appendChild(div);
    }
}

/* =========================================
   RESET PROGRESS
========================================= */
function resetProgress() {
    if (confirm("Are you sure you want to reset all progress?")) {
        localStorage.removeItem("tenseProgress");
        renderProgress();
    }
}

/* =========================================
   MODIFY submitQuiz() TO CALL PROGRESS
========================================= */
const originalSubmitQuiz = submitQuiz;
submitQuiz = function () {
    originalSubmitQuiz();

    const correctCount = quizQuestions.reduce(
        (count, q, index) =>
            count + (selectedAnswers[index] === q.correct ? 1 : 0),
        0
    );

    const timeTaken = Math.floor((Date.now() - quizStartTime) / 1000);

    updateProgress(correctCount, quizQuestions.length, timeTaken);
};

/* =========================================
   LOAD PROGRESS ON PAGE LOAD
========================================= */
renderProgress();

