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
        title: "SIMPLE PRESENT TENSE (वर्तमान सामान्य काल)",
        structure: `
Affirmative: Subject + Verb¹ (+ s/es) + Object
Negative: Subject + do/does + not + Verb¹ + Object
Interrogative: Do/Does + Subject + Verb¹ + Object ?
        `,
        usage: `
👉 “ता है, ती है, ते हैं”
👉 आदत, रोज़ का काम, सामान्य सत्य
        `,
        keywords: "always, usually, daily, often, never",
        example: `
I play cricket. 👉 मैं क्रिकेट खेलता हूँ।
She cooks food. 👉 वह खाना बनाती है।
They go to school daily. 👉 वे रोज़ स्कूल जाते हैं।
He reads a book. 👉 वह किताब पढ़ता है।
We respect our teachers. 👉 हम अपने शिक्षकों का सम्मान करते हैं।
        `
    },
    {
        title: "PRESENT CONTINUOUS TENSE (वर्तमान अपूर्ण काल)",
        structure: "Subject + is/am/are + Verb¹ + ing + Object",
        usage: `
👉 “रहा है, रही है, रहे हैं”
👉 कार्य इस समय चल रहा हो
        `,
        keywords: "now, at present, currently",
        example: `
I am playing cricket. 👉 मैं क्रिकेट खेल रहा हूँ।
She is cooking food. 👉 वह खाना बना रही है।
They are watching TV. 👉 वे टीवी देख रहे हैं।
He is studying now. 👉 वह अभी पढ़ रहा है।
We are learning English. 👉 हम अंग्रेज़ी सीख रहे हैं।
        `
    },
    {
        title: "PRESENT PERFECT TENSE (वर्तमान पूर्ण काल)",
        structure: "Subject + has/have + Verb³ + Object",
        usage: `
👉 “चुका है, चुकी है, चुके हैं”
👉 कार्य अभी-अभी पूरा हुआ हो
        `,
        keywords: "already, just, yet, ever, never",
        example: `
I have finished my work. 👉 मैं अपना काम कर चुका हूँ।
She has cooked food. 👉 वह खाना बना चुकी है।
They have reached home. 👉 वे घर पहुँच चुके हैं।
He has learned Java. 👉 उसने जावा सीख लिया है।
We have completed the project. 👉 हमने परियोजना पूरी कर ली है।
        `
    },
    {
        title: "PRESENT PERFECT CONTINUOUS TENSE (वर्तमान पूर्ण अपूर्ण काल)",
        structure: "Subject + has/have + been + Verb¹ + ing + Object",
        usage: `
👉 भूतकाल में शुरू होकर अब तक चल रहा हो
👉 समय बताया गया हो (since / for)
        `,
        keywords: "since, for, how long",
        example: `
I have been studying for two hours. 👉 मैं दो घंटे से पढ़ रहा हूँ।
She has been working since morning. 👉 वह सुबह से काम कर रही है।
They have been waiting for you. 👉 वे तुम्हारा इंतज़ार कर रहे हैं।
He has been playing cricket. 👉 वह क्रिकेट खेल रहा है।
We have been learning English for months. 👉 हम महीनों से अंग्रेज़ी सीख रहे हैं।
        `
    },
    {
        title: "SIMPLE PAST TENSE (भूतकाल सामान्य काल)",
        structure: `
Affirmative: Subject + Verb² + Object
Negative: Subject + did not + Verb¹ + Object
Interrogative: Did + Subject + Verb¹ + Object ?
        `,
        usage: `
👉 “था, थी, थे”
👉 कार्य भूतकाल में पूरा हो चुका हो
        `,
        keywords: "yesterday, last day, ago",
        example: `
I played cricket. 👉 मैंने क्रिकेट खेला।
She cooked food. 👉 उसने खाना बनाया।
They went to school. 👉 वे स्कूल गए।
He read a book. 👉 उसने किताब पढ़ी।
We respected our teachers. 👉 हमने अपने शिक्षकों का सम्मान किया।
        `
    },
    {
        title: "PAST CONTINUOUS TENSE (भूतकाल अपूर्ण काल)",
        structure: "Subject + was/were + Verb¹ + ing + Object",
        usage: `
👉 “रहा था, रही थी, रहे थे”
👉 भूतकाल में कार्य चल रहा था
        `,
        keywords: "while, when",
        example: `
I was playing cricket. 👉 मैं क्रिकेट खेल रहा था।
She was cooking food. 👉 वह खाना बना रही थी।
They were watching TV. 👉 वे टीवी देख रहे थे।
He was studying. 👉 वह पढ़ रहा था।
We were learning English. 👉 हम अंग्रेज़ी सीख रहे थे।
        `
    },
    {
        title: "PAST PERFECT TENSE (भूतकाल पूर्ण काल)",
        structure: "Subject + had + Verb³ + Object",
        usage: `
👉 एक कार्य दूसरे से पहले पूरा हुआ
👉 “चुका था, चुकी थी”
        `,
        keywords: "before, after",
        example: `
I had finished my work. 👉 मैं अपना काम कर चुका था।
She had cooked food. 👉 वह खाना बना चुकी थी।
They had reached home. 👉 वे घर पहुँच चुके थे।
He had learned Java. 👉 उसने जावा सीख लिया था।
We had completed the project. 👉 हमने परियोजना पूरी कर ली थी।
        `
    },
    {
        title: "PAST PERFECT CONTINUOUS TENSE (भूतकाल पूर्ण अपूर्ण काल)",
        structure: "Subject + had + been + Verb¹ + ing + Object",
        usage: `
👉 भूतकाल में लंबे समय तक चल रहा कार्य
👉 समय बताया गया हो
        `,
        keywords: "since, for",
        example: `
I had been studying for two hours. 👉 मैं दो घंटे से पढ़ रहा था।
She had been working since morning. 👉 वह सुबह से काम कर रही थी।
They had been waiting for you. 👉 वे तुम्हारा इंतज़ार कर रहे थे।
He had been playing cricket. 👉 वह क्रिकेट खेल रहा था।
We had been learning English. 👉 हम अंग्रेज़ी सीख रहे थे।
        `
    },
    {
        title: "SIMPLE FUTURE TENSE (भविष्य सामान्य काल)",
        structure: "Subject + will + Verb¹ + Object",
        usage: `
👉 भविष्य में होने वाला कार्य
👉 “गा, गी, गे”
        `,
        keywords: "tomorrow, next day",
        example: `
I will play cricket. 👉 मैं क्रिकेट खेलूँगा।
She will cook food. 👉 वह खाना बनाएगी।
They will go to school. 👉 वे स्कूल जाएँगे।
He will read a book. 👉 वह किताब पढ़ेगा।
We will learn English. 👉 हम अंग्रेज़ी सीखेंगे।
        `
    },
    {
        title: "FUTURE CONTINUOUS TENSE (भविष्य अपूर्ण काल)",
        structure: "Subject + will be + Verb¹ + ing + Object",
        usage: `
👉 भविष्य में कार्य चल रहा होगा
        `,
        keywords: "at this time tomorrow",
        example: `
I will be playing cricket. 👉 मैं क्रिकेट खेल रहा होऊँगा।
She will be cooking food. 👉 वह खाना बना रही होगी।
They will be watching TV. 👉 वे टीवी देख रहे होंगे।
He will be studying. 👉 वह पढ़ रहा होगा।
We will be learning English. 👉 हम अंग्रेज़ी सीख रहे होंगे।
        `
    },
    {
        title: "FUTURE PERFECT TENSE (भविष्य पूर्ण काल)",
        structure: "Subject + will have + Verb³ + Object",
        usage: `
👉 भविष्य में कार्य पूरा हो चुका होगा
        `,
        keywords: "by, before",
        example: `
I will have finished my work. 👉 मैं अपना काम पूरा कर चुका होऊँगा।
She will have cooked food. 👉 वह खाना बना चुकी होगी।
They will have reached home. 👉 वे घर पहुँच चुके होंगे।
He will have learned Java. 👉 उसने जावा सीख लिया होगा।
We will have completed the project. 👉 हमने परियोजना पूरी कर ली होगी।
        `
    },
    {
        title: "FUTURE PERFECT CONTINUOUS TENSE (भविष्य पूर्ण अपूर्ण काल)",
        structure: "Subject + will have been + Verb¹ + ing + Object",
        usage: `
👉 भविष्य में किसी समय तक कार्य चलता रहेगा
        `,
        keywords: "since, for",
        example: `
I will have been studying for two hours. 👉 मैं दो घंटे से पढ़ रहा होऊँगा।
She will have been working since morning. 👉 वह सुबह से काम कर रही होगी।
They will have been waiting for you. 👉 वे तुम्हारा इंतज़ार कर रहे होंगे।
He will have been playing cricket. 👉 वह क्रिकेट खेल रहा होगा।
We will have been learning English. 👉 हम अंग्रेज़ी सीख रहे होंगे।
        `
    }
];

/* =========================================
   SELECT TENSE FUNCTION
========================================= */
function selectTense(index) {
    document.getElementById("tense-title").innerText = tenses[index].title;
    document.getElementById("structure-text").innerText = tenses[index].structure;
    document.getElementById("usage-text").innerText = tenses[index].usage;
    document.getElementById("keywords-text").innerText = tenses[index].keywords;
    document.getElementById("example-text").innerText = tenses[index].example;

    document.querySelectorAll(".tense-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tense-btn")[index].classList.add("active");
}


/* Load first tense by default */
selectTense(0);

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

        div.innerHTML = `
            <p class="result-question">${index + 1}. ${q.question}</p>
            <p class="result-answer ${isCorrect ? "correct" : "incorrect"}">
                Your Answer: ${q.options[userAnswer] || "Not Answered"}
            </p>
            <p class="result-answer correct">
                Correct Answer: ${q.options[q.correct]}
            </p>
        `;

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
    return JSON.parse(localStorage.getItem("tenseProgress")) || {
        totalQuizzes: 0,
        totalScore: 0,
        bestScore: 0,
        totalTime: 0,
        tenseStats: {}
    };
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

        div.innerHTML = `
            <h4>${tense}</h4>
            <div class="performance-bar">
                <div class="performance-fill" style="width:${percent}%"></div>
            </div>
            <div class="performance-text">${percent}% Correct</div>
        `;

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

