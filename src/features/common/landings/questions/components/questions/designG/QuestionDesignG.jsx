import { useEffect } from "react";
import Steps from "./components/Steps";
import { store } from "../../../../../../../redux/store";
import { useDispatch } from "react-redux";
import { setAnswer } from "../../../../../../../redux/features/answersSlice";

const QuestionDesignG = ({ question, setQuestionId, totalSteps, step, setStep, history, setHistory, topicTitle }) => {
	const dispatch = useDispatch();

	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black-2");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black-2");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	const handleContinue = (nextId, answerId) => {
		const answers = store.getState().answers;
		if (answers) {
			var target = answers.userAnswers.find((item) => item.topicTitle === topicTitle);
			if (target && target.answers.length >= totalSteps) {
				return;
			}
		}

		const answerData = {
			topicTitle: topicTitle,
			answer: {
				questionId: question.id,
				answerId: answerId,
			},
		};

		dispatch(setAnswer(answerData));

		if (nextId) {
			setHistory([...history, question.id]);
			setStep(step + 1);
			setQuestionId(nextId);
		} else {
			// openDialog();
		}
	};

	return (
		<>
			<div className="question-header flex-none">
				<div className="steps-g">
					<div className="item logos">
						<img
							src="/content/images/logos/Cheragh-Yellow.svg"
							alt="Cheragh Logo"
						/>
						<img
							src="/content/images/logos/Cheragh-Text-White.svg"
							alt="Cheragh Logo"
						/>
					</div>
					<div className="item title">
						<span className="current-question">سؤال {step}</span> از {totalSteps}
					</div>
				</div>
			</div>
			<div className="question-body p-0 flex-1">
				<div className="question-image border-radius-0 p-0">
					<img
						src={`/content/images/questions/${question.imageName}`}
						alt="Chart"
					/>
				</div>
			</div>
			<div className="question-footer p-0 d-flex flex-column gap-40">
				<Steps
					step={step}
					totalSteps={totalSteps}
				/>

				<div className="question-title">
					<p>{question.question}</p>
				</div>

				<div className="answers-box-g">
					{question.answers.map((item, index) => (
						<div
							key={index}
							onClick={() => handleContinue(item.nextId, item.answerId)}
							className="answer success">
							{item.title}
						</div>
					))}

					{/* <div className="answer danger">Sell BTC</div> */}
				</div>
			</div>
		</>
	);
};

export default QuestionDesignG;
