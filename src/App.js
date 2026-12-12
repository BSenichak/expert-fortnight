import React, { Component } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TestQuestion from "./components/TestQuestion";
import StartQuiz from "./components/StartQuiz";
import QuizResults from "./components/QuizResults";
import StartPage from "./components/StartPage";

export default class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isQuizStarted: false,
            questionNumber: 0,
            answers: [],
            showResults: false,
            choseQuiz: null,
        };
        this.startQuiz = this.startQuiz.bind(this);
        this.stopQuiz = this.stopQuiz.bind(this);
        this.nextQuestion = this.nextQuestion.bind(this);
        this.prevQuestion = this.prevQuestion.bind(this);
        this.tryAgain = this.tryAgain.bind(this);
        this.setQuiz = this.setQuiz.bind(this);
    }

    quizzes = [
        {
            name: "Capitals",
            description: "Guess the capital of the country",
            questions: [
                {
                    questionId: 1,
                    questionText: "What is the capital of Spain?",
                    answers: ["Madrid", "Barcelona", "Kyiv", "Lviv"],
                    correctAnswer: "Madrid",
                },
                {
                    questionId: 2,
                    questionText: "What is the capital of France?",
                    answers: ["Lyon", "Paris", "Marseille", "Nice"],
                    correctAnswer: "Paris",
                },
                {
                    questionId: 3,
                    questionText: "What is the capital of Germany?",
                    answers: ["Munich", "Hamburg", "Berlin", "Frankfurt"],
                    correctAnswer: "Berlin",
                },
                {
                    questionId: 4,
                    questionText: "What is the capital of Italy?",
                    answers: ["Milan", "Venice", "Naples", "Rome"],
                    correctAnswer: "Rome",
                },
                {
                    questionId: 5,
                    questionText: "What is the capital of Japan?",
                    answers: ["Osaka", "Tokyo", "Kyoto", "Nagoya"],
                    correctAnswer: "Tokyo",
                },
                {
                    questionId: 6,
                    questionText: "What is the capital of Canada?",
                    answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
                    correctAnswer: "Ottawa",
                },
                {
                    questionId: 7,
                    questionText: "What is the capital of Australia?",
                    answers: ["Sydney", "Melbourne", "Perth", "Canberra"],
                    correctAnswer: "Canberra",
                },
                {
                    questionId: 8,
                    questionText: "What is the capital of Brazil?",
                    answers: [
                        "Rio de Janeiro",
                        "Brasília",
                        "São Paulo",
                        "Salvador",
                    ],
                    correctAnswer: "Brasília",
                },
                {
                    questionId: 9,
                    questionText: "What is the capital of Norway?",
                    answers: ["Stockholm", "Helsinki", "Oslo", "Copenhagen"],
                    correctAnswer: "Oslo",
                },
                {
                    questionId: 10,
                    questionText: "What is the capital of South Korea?",
                    answers: ["Busan", "Seoul", "Incheon", "Daegu"],
                    correctAnswer: "Seoul",
                },
            ],
        },
        {
            name: "JavaScript Basics",
            description: "Test your knowledge of JavaScript fundamentals",
            questions: [
                {
                    questionId: 1,
                    questionText: "Which keyword declares a constant?",
                    answers: ["let", "var", "const", "static"],
                    correctAnswer: "const",
                },
                {
                    questionId: 2,
                    questionText:
                        "Which method adds an element to the end of an array?",
                    answers: ["push()", "pop()", "shift()", "unshift()"],
                    correctAnswer: "push()",
                },
                {
                    questionId: 3,
                    questionText: "Which symbol is used for strict equality?",
                    answers: ["=", "==", "===", "!="],
                    correctAnswer: "===",
                },
                {
                    questionId: 4,
                    questionText:
                        "Which function converts JSON into a JavaScript object?",
                    answers: [
                        "JSON.stringify()",
                        "JSON.parse()",
                        "Object.create()",
                        "Array.from()",
                    ],
                    correctAnswer: "JSON.parse()",
                },
                {
                    questionId: 5,
                    questionText: "What does typeof return for a string?",
                    answers: ["text", "string", "char", "object"],
                    correctAnswer: "string",
                },
                {
                    questionId: 6,
                    questionText:
                        "Which method removes the last array element?",
                    answers: ["shift()", "slice()", "pop()", "splice()"],
                    correctAnswer: "pop()",
                },
                {
                    questionId: 7,
                    questionText: "Which keyword creates a function?",
                    answers: ["func", "function", "def", "method"],
                    correctAnswer: "function",
                },
                {
                    questionId: 8,
                    questionText: "What is the result of 2 + '2'?",
                    answers: ["4", "22", "NaN", "undefined"],
                    correctAnswer: "22",
                },
                {
                    questionId: 9,
                    questionText:
                        "Which value represents an intentional absence of a value?",
                    answers: ["null", "NaN", "false", "0"],
                    correctAnswer: "null",
                },
                {
                    questionId: 10,
                    questionText:
                        "Which array method creates a new array by transforming elements?",
                    answers: ["filter()", "map()", "forEach()", "find()"],
                    correctAnswer: "map()",
                },
            ],
        },
        {
            name: "HTML & CSS",
            description: "Explore the basics of web development",
            questions: [
                {
                    questionId: 1,
                    questionText: "What does HTML stand for?",
                    answers: [
                        "HyperText Markup Language",
                        "HighText Machine Language",
                        "Hyper Transfer Main Language",
                        "Home Tool Markup Language",
                    ],
                    correctAnswer: "HyperText Markup Language",
                },
                {
                    questionId: 2,
                    questionText: "Which HTML tag creates a hyperlink?",
                    answers: ["<link>", "<a>", "<href>", "<url>"],
                    correctAnswer: "<a>",
                },
                {
                    questionId: 3,
                    questionText: "Which tag is used to display an image?",
                    answers: ["<picture>", "<image>", "<img>", "<src>"],
                    correctAnswer: "<img>",
                },
                {
                    questionId: 4,
                    questionText: "Which CSS property changes text color?",
                    answers: [
                        "font-color",
                        "text-color",
                        "color",
                        "background",
                    ],
                    correctAnswer: "color",
                },
                {
                    questionId: 5,
                    questionText:
                        "Which CSS property changes the background color?",
                    answers: [
                        "background-color",
                        "color",
                        "bg-color",
                        "background-image",
                    ],
                    correctAnswer: "background-color",
                },
                {
                    questionId: 6,
                    questionText:
                        "Which CSS selector targets an element by ID?",
                    answers: [".", "#", "*", "&"],
                    correctAnswer: "#",
                },
                {
                    questionId: 7,
                    questionText: "Which CSS property controls text size?",
                    answers: [
                        "font-style",
                        "text-size",
                        "font-size",
                        "text-weight",
                    ],
                    correctAnswer: "font-size",
                },
                {
                    questionId: 8,
                    questionText: "Which HTML tag creates an unordered list?",
                    answers: ["<ol>", "<li>", "<ul>", "<list>"],
                    correctAnswer: "<ul>",
                },
                {
                    questionId: 9,
                    questionText:
                        "Which CSS property makes an element a flex container?",
                    answers: [
                        "position: flex",
                        "display: flex",
                        "flex: true",
                        "layout: flex",
                    ],
                    correctAnswer: "display: flex",
                },
                {
                    questionId: 10,
                    questionText:
                        "Which HTML attribute provides alternative text for an image?",
                    answers: ["title", "src", "alt", "name"],
                    correctAnswer: "alt",
                },
            ],
        },
        {
            name: "Computer Science",
            description: "Test your general computer knowledge",
            questions: [
                {
                    questionId: 1,
                    questionText: "What does CPU stand for?",
                    answers: [
                        "Central Processing Unit",
                        "Computer Personal Unit",
                        "Central Program Utility",
                        "Control Processing User",
                    ],
                    correctAnswer: "Central Processing Unit",
                },
                {
                    questionId: 2,
                    questionText: "Which device is used to move the cursor?",
                    answers: ["Keyboard", "Monitor", "Mouse", "Printer"],
                    correctAnswer: "Mouse",
                },
                {
                    questionId: 3,
                    questionText: "What does RAM stand for?",
                    answers: [
                        "Read Access Memory",
                        "Random Access Memory",
                        "Run Active Memory",
                        "Rapid Application Module",
                    ],
                    correctAnswer: "Random Access Memory",
                },
                {
                    questionId: 4,
                    questionText: "Which of these is an operating system?",
                    answers: [
                        "Google Chrome",
                        "Windows",
                        "Microsoft Word",
                        "Photoshop",
                    ],
                    correctAnswer: "Windows",
                },
                {
                    questionId: 5,
                    questionText:
                        "What is the smallest unit of digital information?",
                    answers: ["Byte", "Kilobyte", "Bit", "Megabyte"],
                    correctAnswer: "Bit",
                },
                {
                    questionId: 6,
                    questionText: "Which device displays visual output?",
                    answers: ["Scanner", "Monitor", "Microphone", "Keyboard"],
                    correctAnswer: "Monitor",
                },
                {
                    questionId: 7,
                    questionText: "What does USB stand for?",
                    answers: [
                        "Universal Serial Bus",
                        "United System Board",
                        "Universal System Backup",
                        "User Serial Block",
                    ],
                    correctAnswer: "Universal Serial Bus",
                },
                {
                    questionId: 8,
                    questionText:
                        "Which file extension is commonly used for JavaScript?",
                    answers: [".html", ".css", ".js", ".py"],
                    correctAnswer: ".js",
                },
                {
                    questionId: 9,
                    questionText: "What is a web browser?",
                    answers: [
                        "An operating system",
                        "A program for accessing websites",
                        "A programming language",
                        "A database",
                    ],
                    correctAnswer: "A program for accessing websites",
                },
                {
                    questionId: 10,
                    questionText: "Which component stores data permanently?",
                    answers: ["RAM", "CPU", "SSD", "Cache"],
                    correctAnswer: "SSD",
                },
            ],
        },
        {
            name: "Science & Nature",
            description: "Discover interesting facts about science and nature",
            questions: [
                {
                    questionId: 1,
                    questionText: "Which planet is known as the Red Planet?",
                    answers: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correctAnswer: "Mars",
                },
                {
                    questionId: 2,
                    questionText: "What is the chemical formula for water?",
                    answers: ["CO2", "O2", "H2O", "NaCl"],
                    correctAnswer: "H2O",
                },
                {
                    questionId: 3,
                    questionText: "How many legs does a spider have?",
                    answers: ["6", "8", "10", "4"],
                    correctAnswer: "8",
                },
                {
                    questionId: 4,
                    questionText:
                        "What gas do plants absorb from the atmosphere?",
                    answers: [
                        "Oxygen",
                        "Nitrogen",
                        "Carbon dioxide",
                        "Hydrogen",
                    ],
                    correctAnswer: "Carbon dioxide",
                },
                {
                    questionId: 5,
                    questionText:
                        "Which is the largest planet in our Solar System?",
                    answers: ["Earth", "Saturn", "Jupiter", "Neptune"],
                    correctAnswer: "Jupiter",
                },
                {
                    questionId: 6,
                    questionText: "What is the closest star to Earth?",
                    answers: ["Sirius", "The Sun", "Polaris", "Alpha Centauri"],
                    correctAnswer: "The Sun",
                },
                {
                    questionId: 7,
                    questionText:
                        "At what temperature does water freeze at standard pressure?",
                    answers: ["0°C", "10°C", "32°C", "100°C"],
                    correctAnswer: "0°C",
                },
                {
                    questionId: 8,
                    questionText:
                        "Which organ pumps blood through the human body?",
                    answers: ["Lungs", "Brain", "Heart", "Liver"],
                    correctAnswer: "Heart",
                },
                {
                    questionId: 9,
                    questionText: "What is the hardest natural substance?",
                    answers: ["Iron", "Diamond", "Quartz", "Granite"],
                    correctAnswer: "Diamond",
                },
                {
                    questionId: 10,
                    questionText: "Which ocean is the largest?",
                    answers: [
                        "Atlantic Ocean",
                        "Indian Ocean",
                        "Arctic Ocean",
                        "Pacific Ocean",
                    ],
                    correctAnswer: "Pacific Ocean",
                },
            ],
        },
    ];

    startQuiz() {
        this.setState({ isQuizStarted: true });
    }
    stopQuiz(answers) {
        this.setState({
            isQuizStarted: false,
            questionNumber: 0,
            answers,
            showResults: true,
        });
    }

    nextQuestion() {
        this.setState((prev) => ({ questionNumber: prev.questionNumber + 1 }));
    }
    prevQuestion() {
        this.setState((prev) => ({ questionNumber: prev.questionNumber - 1 }));
    }

    tryAgain() {
        this.setState((prev) => ({
            showResults: false,
            answers: [],
            choseQuiz: null,
        }));
    }

    setQuiz(index) {
        this.setState({ choseQuiz: index });
    }

    render() {
        return (
            <>
                <Header />
                <main>
                    {this.state.choseQuiz == null && (
                        <StartPage
                            quizzes={this.quizzes}
                            setQuiz={this.setQuiz}
                        />
                    )}
                    {this.state.choseQuiz !== null &&
                        (!this.state.showResults ? (
                            this.state.isQuizStarted ? (
                                <TestQuestion
                                    questionId={
                                        this.quizzes[this.state.choseQuiz]
                                            .questions[
                                            this.state.questionNumber
                                        ].questionId
                                    }
                                    questionText={
                                        this.quizzes[this.state.choseQuiz]
                                            .questions[
                                            this.state.questionNumber
                                        ].questionText
                                    }
                                    answers={
                                        this.quizzes[this.state.choseQuiz]
                                            .questions[
                                            this.state.questionNumber
                                        ].answers
                                    }
                                    next={this.nextQuestion}
                                    prev={this.prevQuestion}
                                    questionsCount={
                                        this.quizzes[this.state.choseQuiz]
                                            .questions.length
                                    }
                                    stop={this.stopQuiz}
                                />
                            ) : (
                                <StartQuiz
                                    name={
                                        this.quizzes[this.state.choseQuiz].name
                                    }
                                    description={
                                        this.quizzes[this.state.choseQuiz]
                                            .description
                                    }
                                    startQuiz={this.startQuiz}
                                />
                            )
                        ) : (
                            <QuizResults
                                quiz={this.quizzes[this.state.choseQuiz]}
                                results={this.state.answers}
                                tryAgain={this.tryAgain}
                            />
                        ))}
                </main>
                <Footer />
            </>
        );
    }
}
