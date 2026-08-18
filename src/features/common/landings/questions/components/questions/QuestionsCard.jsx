import { useDispatch } from "react-redux";
import { setAnswer, removeLastAnswer } from "../../../../../../redux/features/answersSlice";
import { store } from "../../../../../../redux/store";
import { convertNumbersToPersian } from "../../../../../../utils/convertNumbersToPersian";

const QuestionsCard = ({ question, setQuestionId, stepsCount, currentStep, setStep, history, setHistory, setPageStep }) => {
	const dispatch = useDispatch();
	const steps = [];

	for (let i = 0; i < stepsCount; i++) {
		steps.push(
			<div
				key={i}
				className={`step ${i + 1 <= currentStep ? "active" : ""}`}></div>
		);
	}

	const handleContinue = (currentQuestionId, nextId, answerTitle) => {
		const answers = store.getState().answers.answers;
		if (answers.length >= stepsCount) {
			return;
		}

		const answerData = {
			question: question.question,
			answer: answerTitle,
		};

		dispatch(setAnswer(answerData));

		if (nextId) {
			setHistory([...history, currentQuestionId]);
			setStep(currentStep + 1);
			setQuestionId(nextId);
		} else {
			// const finalAnswers = store.getState().answers.answers;
			// console.log("Final Answers:", finalAnswers);

			setPageStep(3);

			//@todo: Send Data To Server
		}
	};

	const handlePrevious = () => {
		if (history.length === 0) return;

		const lastQuestionId = history[history.length - 1];
		setHistory(history.slice(0, -1));
		dispatch(removeLastAnswer());

		setStep(currentStep - 1);
		setQuestionId(lastQuestionId);
	};

	return (
		<div className="main-content p-0">
			<div className="question-container">
				<div className="question-header">
					<div className="steps">
						{currentStep > 1 && (
							<button onClick={handlePrevious}>
								<img
									src="/content/images/icons/arrow-right.svg"
									alt="arrow-right"
								/>
							</button>
						)}
						{steps}
					</div>
					<div className="question-title">
						<p>{question.question}</p>
					</div>
				</div>
				<div className="question-body">
					<div className="w-100">
						<div className="grid grid-2">
							{question.answers.map((item, index) => {
								const number = index + 1;
								const persianNumber = convertNumbersToPersian(number);

								return (
									<div
										key={index}
										className="answer-card disable-select item"
										onClick={() => handleContinue(question.id, item.nextId, item.title)}>
										<div className="number-div">
											<span>{persianNumber}</span>
										</div>
										<span>{item.title}</span>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default QuestionsCard;
