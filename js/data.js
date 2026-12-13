// Shared course and lesson data. Add a new lesson here, not a new HTML page.
var courses = [
    {
        "id": "web",
        "title": "Web Programming",
        "category": "Development",
        "symbol": "{ }",
        "description": "Build interactive websites with HTML, CSS and JavaScript.",
        "lessons": [
            {
                "title": "HTML and CSS",
                "videoId": "a_iQb1lnAEQ",
                "creator": "freeCodeCamp.org",
                "pdf": "assets/pdfs/html-css.pdf",
                "points": [
                    "HTML defines the structure of the page.",
                    "CSS selectors target elements and declarations change their presentation.",
                    "The box model consists of content, padding, border and margin."
                ],
                "exercise": "Create a course card using HTML and an external CSS stylesheet."
            },
            {
                "title": "JavaScript fundamentals",
                "videoId": "PkZNo7MFNFg",
                "creator": "freeCodeCamp.org",
                "pdf": "assets/pdfs/js-basics.pdf",
                "points": [
                    "Variables store values; arrays hold multiple values.",
                    "Conditions control decisions; loops repeat statements.",
                    "Functions accept arguments and can return a result."
                ],
                "exercise": "Write a function that calculates a percentage using two numerical parameters."
            },
            {
                "title": "DOM manipulation",
                "videoId": "0ik6X4DJKCc",
                "creator": "Traversy Media",
                "pdf": "assets/pdfs/dom.pdf",
                "points": [
                    "getElementById selects an element by ID.",
                    "Use textContent for plain text, value for form values and innerHTML for markup.",
                    "Change CSS through the style property or by changing a class."
                ],
                "exercise": "Create a button and change a paragraph when the button is clicked."
            },
            {
                "title": "Event handling",
                "videoId": "wK2cBMcDTss",
                "creator": "Traversy Media",
                "pdf": "assets/pdfs/events.pdf",
                "points": [
                    "addEventListener registers a function to run when an event occurs.",
                    "Use click for a button, input for live typing, and focus or blur for field help.",
                    "Pass a function reference without parentheses when registering a named handler."
                ],
                "exercise": "Register an input listener that displays the number of typed characters."
            }
        ]
    },
    {
        "id": "ml",
        "title": "Machine Learning",
        "category": "Data Science",
        "symbol": "ML",
        "description": "Explore how models learn patterns from data.",
        "lessons": [
            {
                "title": "Introduction to machine learning",
                "videoId": "Gv9_4yMHFhI",
                "creator": "StatQuest with Josh Starmer",
                "pdf": "assets/pdfs/ml-intro.pdf",
                "points": [
                    "Machine learning uses examples to learn patterns.",
                    "Supervised learning uses labelled training data.",
                    "Evaluate a model on held-out data to estimate generalization."
                ],
                "exercise": "Explain the difference between classification and regression with an example."
            }
        ]
    },
    {
        "id": "cloud",
        "title": "Cloud Computing",
        "category": "Infrastructure",
        "symbol": "CL",
        "description": "Learn the foundations of on-demand computing resources.",
        "lessons": [
            {
                "title": "Introduction to cloud computing",
                "videoId": "mxT233EdY5c",
                "creator": "Amazon Web Services",
                "pdf": "assets/pdfs/cloud-intro.pdf",
                "points": [
                    "Cloud computing provides on-demand access to IT resources.",
                    "Compute, storage and databases are common cloud services.",
                    "Elasticity allows resources to adjust to changing demand."
                ],
                "exercise": "Describe a scenario where a website benefits from scaling its resources."
            }
        ]
    }
];
