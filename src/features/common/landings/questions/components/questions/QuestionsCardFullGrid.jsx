import { useDispatch } from "react-redux";
import { setAnswer, removeLastAnswer } from "../../../../../../redux/features/answersSlice";
import { store } from "../../../../../../redux/store";
// import ZoomableImage from "../../../../../components/common/ZoomableImage";

const QuestionsCardFullGrid = ({ question, setQuestionId, stepsCount, currentStep, setStep, history, setHistory, setPageStep, topicTitle, handler }) => {
	const dispatch = useDispatch();
	const steps = [];

	for (let i = 0; i < stepsCount; i++) {
		steps.push(
			<div
				key={i}
				className={`step ${i + 1 <= currentStep ? "active" : ""}`}></div>
		);
	}

	const handleContinue = (nextId, answerId) => {
		const answers = store.getState().answers;
		if (answers) {
			var target = answers.userAnswers.find((item) => item.topicTitle === topicTitle);
			if (target && target.answers.length >= stepsCount) {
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
			setStep(currentStep + 1);
			setQuestionId(nextId);
		} else {
			setPageStep(3);
			handler();

			//@todo: Send Data To Server
		}
	};

	const handlePrevious = () => {
		if (history.length === 0) return;

		const lastQuestionId = history[history.length - 1];
		setHistory(history.slice(0, -1));
		dispatch(removeLastAnswer(topicTitle));

		setStep(currentStep - 1);
		setQuestionId(lastQuestionId);
	};

	return (
		<>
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
				{question.imageName ? (
					<div className="question-image">
						{/* <ZoomableImage
								src={`/content/images/questions/Charts/${question.imageName}?v=1.1.2`}
								alt={question.question}
							/> */}
						<img
							src={`/content/images/questions/Charts/${question.imageName}?v=1.1.2`}
							alt={question.question}
						/>
					</div>
				) : (
					<div className="question-title">
						<p>{question.question}</p>
					</div>
				)}
			</div>
			<div className="question-body">
				<div className="answers-box">
					{question.imageName && <p className="question">{question.question}</p>}
					{question.answers.map((item, index) => {
						return (
							<div
								onClick={() => handleContinue(item.nextId, item.id)}
								key={index}
								className="answer disable-select">
								<span>{item.title}</span>
							</div>
						);
					})}
				</div>
			</div>
		</>
	);
};

export default QuestionsCardFullGrid;
