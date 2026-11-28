import React, { Component } from "react";
import style from "../styles/components/TestQuestion.module.scss";

export default class TestQuestion extends Component {
    render() {
        return (
            <div className={style.question}>
                <h2>
                    Question {this.props.questionId}: {this.props.questionText}
                </h2>
                <ul>
                    {this.props.answers.map((question, i) => (
                        <li key={i} className="form-field">
                            <input
                                type="radio"
                                name="answer"
                                id={"answer_" + i}
                                value={question}
                                className="radio theme-success"
                            />
                            <label htmlFor={"answer_" + i}>{question}</label>
                        </li>
                    ))}
                </ul>
                <div className={style.btns}>
                    <button
                        onClick={this.props.prev}
                        disabled={this.props.questionId === 1}
                        className="btn btn-primary"
                    >
                        Previous
                    </button>
                    <button className="btn btn-success">Submit</button>
                    <button
                        onClick={this.props.next}
                        disabled={
                            this.props.questionId === this.props.questionsCount
                        }
                        className="btn btn-primary"
                    >
                        Next
                    </button>
                </div>
                <button
                    onClick={this.props.stop}
                    className="btn btn-outline-danger"
                >
                    STOP
                </button>
            </div>
        );
    }
}
