import { useEffect } from "react";

const QuestionDesignH = ({ question, setQuestionId, totalSteps, step, setStep, history, setHistory, topicTitle }) => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-gray");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-gray");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<>
			<div className="question-header flex-none">
				<div className="steps-h">
					<button>
						<img
							src="/content/images/icons/Navigation-Right.svg"
							alt="navigation right"
						/>
					</button>
					<div className="steps-container">
						<div className="step active"></div>
						<div className="step"></div>
						<div className="step"></div>
					</div>
				</div>
			</div>
			<div className="question-body flex-1">
				<div className="question-title">
					<p className="text-black">با توجه به تصویر داده شده بهترین جای استاپ لاس کجاست؟</p>
				</div>
				<div className="answers-box-h">
					<label className="answer">
						<input
							type="radio"
							name="answer"
						/>
						<div className="answer-title">گزینه A</div>
						<div className="answer-image">
							<span className="radio-mark"></span>
							<img
								src="/content/images/questions/image-3.svg"
								alt="Chart"
							/>
						</div>
					</label>
					<label className="answer">
						<input
							type="radio"
							name="answer"
						/>
						<div className="answer-title">گزینه B</div>
						<div className="answer-image">
							<span className="radio-mark"></span>
							<img
								src="/content/images/questions/image-3.svg"
								alt="Chart"
							/>
						</div>
					</label>
				</div>
			</div>
			<div className="question-footer">
				<button className="button button-secondary border-radius-18 border-color-black-10 w-100">ثبت پاسخ</button>
			</div>
		</>
	);
};

export default QuestionDesignH;
