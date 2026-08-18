import { useEffect, useState } from "react";
import Steps from "./components/Steps";
import ResultDialog from "./components/ResultDialog";
import { store } from "../../../../../../../redux/store";
import { useDispatch } from "react-redux";
import { setAnswer, removeLastAnswer } from "../../../../../../../redux/features/answersSlice";

const QuestionDesignE = ({ question, setQuestionId, totalSteps, step, setStep, history, setHistory, topicTitle }) => {
	const [dialogState, setDialogState] = useState("closed");

	const dispatch = useDispatch();

	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black-gradient");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black-gradient");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	const openDialog = () => {
		setDialogState("active");
	};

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
			openDialog();
		}
	};

	const handlePrevious = () => {
		if (history.length === 0) return;

		const lastQuestionId = history[history.length - 1];
		setHistory(history.slice(0, -1));
		dispatch(removeLastAnswer(topicTitle));

		setStep(step - 1);
		setQuestionId(lastQuestionId);
	};

	return (
		<>
			<div className="question-header flex-none p-0">
				<Steps
					step={step}
					totalSteps={totalSteps}
					handlePrevious={handlePrevious}
				/>
			</div>
			<div className="question-body flex-1">
				<div className="design-e">
					<div className="question-topic">
						<div className="logo">
							<img
								src="/content/images/logos/ch.svg"
								alt="cheragh logo"
							/>
						</div>
						<span>تست تعیین سطح چراغ</span>
					</div>
					<div className="question-image border-radius-0">
						<img
							src="/content/images/questions/Image.svg"
							alt="chart"
						/>
					</div>
					<div className="question-title">
						<p className="fs-20">{question.question}</p>
					</div>
				</div>
			</div>
			<div className="question-footer">
				<div className="answers-box-e">
					{question.answers.map((item, index) => (
						<div
							key={index}
							onClick={() => handleContinue(item.nextId, item.answerId)}
							className="answer">
							<span>{item.title}</span>
						</div>
					))}
				</div>
			</div>

			<ResultDialog
				dialogState={dialogState}
				setDialogState={setDialogState}
			/>
		</>
	);
};

export default QuestionDesignE;
