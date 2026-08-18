import { useEffect } from "react";
import Steps from "./components/Steps";
import TextDesign from "./components/TextDesign";
import ImageDesign from "./components/ImageDesign";
import { store } from "../../../../../../../redux/store";
import { useDispatch } from "react-redux";
import { setAnswer } from "../../../../../../../redux/features/answersSlice";

const QuestionDesignF = ({ question, setQuestionId, totalSteps, step, setStep, history, setHistory, topicTitle }) => {
	const dispatch = useDispatch();

	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-white");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-white");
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
			// TODO STH
		}
	};

	return (
		<>
			<div className="question-header flex-none p-0">
				<Steps
					step={step}
					setStep={setStep}
					totalSteps={totalSteps}
					setQuestionId={setQuestionId}
					history={history}
					setHistory={setHistory}
					topicTitle={topicTitle}
				/>
			</div>
			{question.imageName ? <ImageDesign /> : <TextDesign question={question} />}
			<div className="question-footer padding-10-24">
				<div className="answers-box-f">
					{question.answers.map((item, index) => (
						<div
							key={index}
							onClick={() => handleContinue(item.nextId, item.answerId)}
							className="answer disable-select">
							{item.title}
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export default QuestionDesignF;
