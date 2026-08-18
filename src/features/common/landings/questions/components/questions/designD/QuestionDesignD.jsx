import { useEffect } from "react";
import ImageDesign from "./components/ImageDesign";
import TextDesign from "./components/TextDesign";
import { store } from "../../../../../../../redux/store";
import { useDispatch } from "react-redux";
import { setAnswer } from "../../../../../../../redux/features/answersSlice";

const QuestionDesignD = ({ question, setQuestionId, totalSteps, step, setStep, history, setHistory, topicTitle }) => {
	const dispatch = useDispatch();

	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black-gradient");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black-gradient");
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
			setStep(3);
			// handler();
		}
	};

	if (question.imageName) {
		return (
			<ImageDesign
				question={question}
				handleNextQuestion={handleContinue}
				step={step}
				totalSteps={totalSteps}
				setStep={setStep}
				history={history}
				setHistory={setHistory}
				setQuestionId={setQuestionId}
				topicTitle={topicTitle}
			/>
		);
	} else {
		return (
			<TextDesign
				question={question}
				handleNextQuestion={handleContinue}
				step={step}
				totalSteps={totalSteps}
				setStep={setStep}
				history={history}
				setHistory={setHistory}
				setQuestionId={setQuestionId}
				topicTitle={topicTitle}
			/>
		);
	}
};

export default QuestionDesignD;
