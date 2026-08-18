import { useDispatch } from "react-redux";
import { removeLastAnswer } from "../../../../../../../../redux/features/answersSlice";

const Steps = ({ step, totalSteps, setStep, history, setHistory, setQuestionId, topicTitle }) => {
	const dispatch = useDispatch();

	const steps = [];

	for (let i = 0; i < totalSteps; i++) {
		const newStep = {
			isActive: i + 1 <= step,
		};

		steps.push(newStep);
	}

	const handlePrevious = () => {
		if (history.length === 0) return;

		const lastQuestionId = history[history.length - 1];
		setHistory(history.slice(0, -1));
		dispatch(removeLastAnswer(topicTitle));

		setStep(step - 1);
		setQuestionId(lastQuestionId);
	};

	return (
		<div className="question-header flex-none">
			<div className="steps">
				{step > 1 ? (
					<button
						onClick={handlePrevious}
						className="button-light">
						<img
							src="/content/images/icons/arrow-right.svg"
							alt="arrow-right"
						/>
					</button>
				) : (
					<></>
				)}
				{steps.map((item, index) => (
					<div
						key={index}
						className={`step ${item.isActive ? "active" : ""}`}></div>
				))}
			</div>
		</div>
	);
};

export default Steps;
