import { useEffect } from "react";
import Steps from "./components/Steps";
import { store } from "../../../../../../../redux/store";
import { useDispatch } from "react-redux";
import { setAnswer } from "../../../../../../../redux/features/answersSlice";

const QuestionDesignI = ({ question, setQuestionId, totalSteps, step, setStep, history, setHistory, topicTitle }) => {
	const dispatch = useDispatch();

	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-white-smoke");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-white-smoke");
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
			<div className="question-body flex-1 p-0 items-center mt-10">
				<div className="question-title padding-10-24 flex-none ">
					<p className="text-black fs-20">{question.question}</p>
				</div>
				<div className="question-image border-radius-0">
					<img
						src="/content/images/questions/Image.svg"
						alt="Chart Image"
					/>
				</div>
			</div>
			<div className="question-footer mt-10">
				<div className="answers-box-i">
					{question.answers.map((item, index) => (
						<div
							key={index}
							onClick={() => handleContinue(item.nextId, item.answerId)}
							className="answer disable-select">
							<div className="answer-image success">
								<img
									src="/content/images/icons/Answer-Check.svg"
									alt="Answer Check"
								/>
							</div>
							<span>{item.title}</span>
						</div>
					))}

					{/* <div className="answer disable-select">
								<div className="answer-image danger">
									<img
										src="/content/images/icons/Reject-Answer.svg"
										alt="Reject Answer"
									/>
								</div>
								<span>اشتباه</span>
							</div> */}
				</div>
			</div>
		</>
	);
};

export default QuestionDesignI;
