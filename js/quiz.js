var quizQuestions = [];
var quizAnswers = [];
var quizSubmitted = false;

function registerAnswer(input, questionIndex, optionIndex) {
    input.addEventListener("change", function () {
        quizAnswers[questionIndex] = optionIndex;
        for (var j = 0; j < quizQuestions[questionIndex].options.length; j++) {
            var label = document.getElementById("option-" + questionIndex + "-" + j);
            label.className = j == optionIndex ? "quiz-option selected" : "quiz-option";
        }
        document.getElementById("quizMessage").textContent = "";
        updateQuizProgress();
    }, false);
}

function updateQuizProgress() {
    var answered = 0;
    for (var i = 0; i < quizAnswers.length; i++) {
        if (quizAnswers[i] != -1) answered++;
    }
    var percent = quizQuestions.length ? Math.round(answered / quizQuestions.length * 100) : 0;
    document.getElementById("answerProgress").textContent = answered + " of " + quizQuestions.length + " answered";
    document.getElementById("quizProgress").style.width = percent + "%";
}

function renderQuiz() {
    var id = document.getElementById("quizCourse").value;
    var course;
    for (var i = 0; i < courses.length; i++) {
        if (courses[i].id == id) course = courses[i];
    }
    if (!course) return;
    quizQuestions = quizBank[id] || [];
    quizAnswers = [];
    quizSubmitted = false;
    document.getElementById("quizTitle").textContent = course.title + " quiz";
    document.getElementById("quizDescription").textContent = quizQuestions.length + " multiple-choice questions · One correct answer each";
    document.getElementById("backToCourse").href = "workspace.html#" + id;
    document.getElementById("reviewCourse").href = "workspace.html#" + id;
    document.getElementById("resultPanel").hidden = true;
    document.getElementById("submitQuiz").disabled = quizQuestions.length == 0;
    document.getElementById("quizMessage").textContent = quizQuestions.length ? "" : "No questions available for this course yet.";
    var list = document.getElementById("questionList");
    list.innerHTML = "";
    for (var i = 0; i < quizQuestions.length; i++) {
        quizAnswers[i] = -1;
        var question = quizQuestions[i];
        var fieldset = document.createElement("fieldset");
        fieldset.className = "quiz-question";
        var legend = document.createElement("legend");
        legend.textContent = (i + 1) + ". " + question.question;
        fieldset.appendChild(legend);
        for (var j = 0; j < question.options.length; j++) {
            var label = document.createElement("label");
            label.id = "option-" + i + "-" + j;
            label.className = "quiz-option";
            var input = document.createElement("input");
            input.type = "radio";
            input.name = "question" + i;
            input.id = "answer-" + i + "-" + j;
            input.value = j;
            registerAnswer(input, i, j);
            var text = document.createElement("span");
            text.textContent = String.fromCharCode(65 + j) + ". " + question.options[j];
            label.appendChild(input);
            label.appendChild(text);
            fieldset.appendChild(label);
        }
        list.appendChild(fieldset);
    }
    updateQuizProgress();
}

function appendResultCell(row, text, className) {
    var cell = document.createElement("td");
    cell.textContent = text;
    if (className) cell.className = className;
    row.appendChild(cell);
}

function gradeQuiz(event) {
    event.preventDefault();
    if (quizSubmitted || quizQuestions.length == 0) return;
    for (var i = 0; i < quizAnswers.length; i++) {
        if (quizAnswers[i] == -1) {
            document.getElementById("quizMessage").textContent = "Please answer every question before submitting. Start with question " + (i + 1) + ".";
            document.getElementById("answer-" + i + "-0").focus();
            return;
        }
    }
    quizSubmitted = true;
    var score = 0;
    var rows = document.getElementById("resultRows");
    var explanations = document.getElementById("explanationList");
    rows.innerHTML = "";
    explanations.innerHTML = "";
    for (var i = 0; i < quizQuestions.length; i++) {
        var question = quizQuestions[i];
        var correct = quizAnswers[i] == question.answer;
        if (correct) score++;
        for (var j = 0; j < question.options.length; j++) {
            document.getElementById("answer-" + i + "-" + j).disabled = true;
            var label = document.getElementById("option-" + i + "-" + j);
            if (j == question.answer) label.className = "quiz-option correct";
            else if (j == quizAnswers[i]) label.className = "quiz-option incorrect";
        }
        var row = document.createElement("tr");
        appendResultCell(row, (i + 1) + ". " + question.question);
        appendResultCell(row, question.options[quizAnswers[i]]);
        appendResultCell(row, question.options[question.answer]);
        appendResultCell(row, correct ? "Correct" : "Incorrect", correct ? "result-correct" : "result-incorrect");
        rows.appendChild(row);
        var explanation = document.createElement("li");
        explanation.textContent = question.explanation;
        explanations.appendChild(explanation);
    }
    var percent = Math.round(score / quizQuestions.length * 100);
    var courseId = document.getElementById("quizCourse").value;
    var previous = readStudy(courseId + ".quiz", {attempts: 0, best: 0});
    writeStudy(courseId + ".quiz", {attempts: previous.attempts + 1, best: Math.max(previous.best, percent), latest: percent, correct: score, total: quizQuestions.length});
    document.getElementById("scorePercent").textContent = percent + "%";
    document.getElementById("scoreText").textContent = score + " / " + quizQuestions.length + " correct answers";
    var feedback;
    if (score == quizQuestions.length) feedback = "Excellent! You answered every question correctly.";
    else if (percent >= 70) feedback = "Good work! Review the explanations to strengthen your understanding.";
    else feedback = "Keep practicing. Review the lessons and try again.";
    document.getElementById("scoreFeedback").textContent = feedback;
    document.getElementById("quizMessage").textContent = "";
    document.getElementById("submitQuiz").disabled = true;
    document.getElementById("resultPanel").hidden = false;
    document.getElementById("resultsTitle").focus();
}

function resetQuiz(event) {
    event.preventDefault();
    renderQuiz();
}

function initQuiz() {
    var select = document.getElementById("quizCourse");
    for (var i = 0; i < courses.length; i++) {
        var option = document.createElement("option");
        option.value = courses[i].id;
        option.textContent = courses[i].title;
        select.appendChild(option);
    }
    var id = window.location.hash.substring(1);
    for (var i = 0; i < courses.length; i++) {
        if (courses[i].id == id) select.value = id;
    }
    select.addEventListener("change", renderQuiz, false);
    var form = document.getElementById("quizForm");
    form.addEventListener("submit", gradeQuiz, false);
    form.addEventListener("reset", resetQuiz, false);
    document.getElementById("retryQuiz").addEventListener("click", function () {
        renderQuiz();
        document.getElementById("quizCourse").focus();
    }, false);
    renderQuiz();
}
window.addEventListener("load", initQuiz, false);
