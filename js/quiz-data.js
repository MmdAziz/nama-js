// Original practice questions based on the introductory lessons in Nama.
// answer is the zero-based index of the correct option.
var quizBank = {
    web: [
        { question: "Which element is used for the main heading of an HTML page?", options: ["<p>", "<h1>", "<div>", "<span>"], answer: 1, explanation: "h1 represents a top-level heading." },
        { question: "With the default content-box model, an element has width 200px, padding 10px and border 2px on each side. What is its total width excluding margins?", options: ["200px", "220px", "224px", "212px"], answer: 2, explanation: "200 + 2 × 10 + 2 × 2 = 224px." },
        { question: 'What is the result of "42" - 2 in JavaScript?', options: ['"40" (string)', '"422" (string)', 'NaN', '40 (number)'], answer: 3, explanation: "Subtraction converts the numeric string into a number before calculating." },
        { question: "What is the length of the array [2,,,20]?", options: ["4", "2", "3", "5"], answer: 0, explanation: "The array has two values and two empty slots. All four positions count toward length." },
        { question: "If b = 1, what is b after evaluating true || ++b > 1?", options: ["2", "1", "0", "undefined"], answer: 1, explanation: "OR short-circuits when its left operand is true, so the increment is skipped." },
        { question: "Which property reads the text typed into an input field?", options: ["innerHTML", "textContent", "value", "style"], answer: 2, explanation: "The value property accesses a form field's current value." },
        { question: "Which statement correctly registers a named function for a form submission?", options: ['form.addEventListener("onsubmit", validate);', 'form.addEventListener("submit", validate());', 'form.addEventListener("onsubmit", validate());', 'form.addEventListener("submit", validate);'], answer: 3, explanation: "Use the event name without on and pass the function reference without parentheses." },
        { question: "Which event is triggered when an input gains focus via the mouse or Tab key?", options: ["focus", "blur", "reset", "load"], answer: 0, explanation: "The focus event occurs when the element gains focus, regardless of how the user reaches it." }
    ],
    ml: [
        { question: "What is the primary goal of machine learning?", options: ["Manually specify every decision", "Learn patterns from data", "Store files without processing", "Replace all data with random values"], answer: 1, explanation: "Machine learning models learn patterns from examples to make predictions or other decisions." },
        { question: "Which type of learning uses labelled training examples?", options: ["Unsupervised learning", "Clustering", "Supervised learning", "Dimensionality reduction"], answer: 2, explanation: "Supervised learning trains using examples with known target values." },
        { question: "Predicting whether an email is spam or not spam is an example of what?", options: ["Regression", "Feature scaling", "Data storage", "Classification"], answer: 3, explanation: "Classification predicts discrete categories, here spam or not spam." },
        { question: "Predicting a house price as a numerical value is an example of what?", options: ["Regression", "Classification", "Clustering", "Label encoding"], answer: 0, explanation: "Regression predicts numeric quantities such as house prices." },
        { question: "Why evaluate a model on held-out test data?", options: ["To increase its number of features", "To estimate performance on unseen data", "To train it on test labels", "To remove the need for training"], answer: 1, explanation: "Testing on unseen examples helps estimate the model's generalization performance." }
    ],
    cloud: [
        { question: "What is a defining feature of cloud computing?", options: ["All servers must be owned by each user", "Resources cannot be changed", "On-demand access to computing resources", "Internet access is always prohibited"], answer: 2, explanation: "Cloud computing makes computing resources available on demand." },
        { question: "Which resource is primarily used to keep files and objects?", options: ["Compute", "Load balancing", "Monitoring", "Storage"], answer: 3, explanation: "Storage services keep files, objects or other data." },
        { question: "A website adds computing resources during a traffic spike and removes them afterward. Which concept does this demonstrate?", options: ["Elasticity", "Encryption", "Data compression", "Static allocation"], answer: 0, explanation: "Elasticity means adjusting resources to changing demand, including scaling out and in." },
        { question: "Which resource is primarily responsible for running application code?", options: ["Object storage", "Compute", "A backup archive", "A DNS record"], answer: 1, explanation: "Compute resources provide processing capacity to execute applications." },
        { question: "Which service category is most suitable for storing and querying structured application records?", options: ["Content delivery", "Load balancing", "Database", "Network monitoring"], answer: 2, explanation: "Databases organize data and support operations such as inserting and querying records." }
    ]
};
