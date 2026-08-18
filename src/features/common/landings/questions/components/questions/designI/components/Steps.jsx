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
		<div
			className="steps-i"
			style={{ justifyContent: step > 1 ? "space-between" : "center" }}>
			{step > 1 ? (
				<button onClick={handlePrevious}>
					<img
						src="/content/images/icons/arrow-right.svg"
						alt="Arrow right"
					/>
				</button>
			) : (
				<></>
			)}
			<div className="step-number">
				سؤال {step} از {totalSteps}
			</div>
		</div>
	);
};

export default Steps;
