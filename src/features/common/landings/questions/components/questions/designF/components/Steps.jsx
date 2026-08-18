import { useDispatch } from "react-redux";
import { removeLastAnswer } from "../../../../../../../../redux/features/answersSlice";

const Steps = ({ step, setStep, totalSteps, setQuestionId, history, setHistory, topicTitle }) => {
	const dispatch = useDispatch();

	const handlePrevious = () => {
		if (history.length === 0) return;

		const lastQuestionId = history[history.length - 1];
		setHistory(history.slice(0, -1));
		dispatch(removeLastAnswer(topicTitle));

		setStep(step - 1);
		setQuestionId(lastQuestionId);
	};

	return (
		<div className="steps-f">
			<div className="step">
				{step > 1 ? (
					<button onClick={handlePrevious}>
						<img
							src="/content/images/icons/Navigation-Right.svg"
							alt="navigation right"
						/>
					</button>
				) : (
					<></>
				)}
				<div className="step-container">
					<div
						className="step-progress"
						style={{ width: `${Math.floor((step / totalSteps) * 100)}%` }}></div>
				</div>
			</div>
			<div className="number">
				<span className="current">{step}</span>/{totalSteps}
			</div>
		</div>
	);
};

export default Steps;
