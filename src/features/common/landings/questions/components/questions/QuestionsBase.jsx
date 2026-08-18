import { useState, useEffect } from "react";
import QuestionsCardFullGrid from "./QuestionsCardFullGrid";
import QuestionsCard from "./QuestionsCard";
import QuestionsIconChoices from "./QuestionsIconChoices";
import QuestionDesignC from "./designC/QuestionDesignC";
import QuestionDesignD from "./designD/QuestionDesignD";
import QuestionDesignE from "./designE/QuestionDesignE";
import QuestionDesignF from "./designF/QuestionDesignF";
import QuestionDesignG from "./designG/QuestionDesignG";
import QuestionDesignH from "./designH/QuestionDesignH";
import QuestionDesignI from "./designI/QuestionDesignI";

const QuestionsBase = ({ questionsList, topicTitle = "", stepsCount, questionTemplateName = "", setStep: setPageStep, handler }) => {
	const [questionId, setQuestionId] = useState(1);
	const [question, setQuestion] = useState();
	const [history, setHistory] = useState([]);
	const [step, setStep] = useState(1);

	useEffect(() => {
		const targetQuestion = questionsList.find((q) => q.id == questionId);
		if (targetQuestion) {
			setQuestion(targetQuestion);
		}
	}, [questionId, questionsList]);

	return (
		<>
			{question && (
				<>
					{(() => {
						switch (questionTemplateName) {
							case "questionCardFullGrid":
								return (
									<QuestionsCardFullGrid
										question={question}
										setQuestionId={setQuestionId}
										stepsCount={stepsCount}
										currentStep={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										setPageStep={setPageStep}
										topicTitle={topicTitle}
										handler={handler}
									/>
								);
							case "questionCard":
								return (
									<QuestionsCard
										question={question}
										setQuestionId={setQuestionId}
										stepsCount={stepsCount}
										currentStep={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										setPageStep={setPageStep}
									/>
								);
							case "questionDesignC":
								return (
									<QuestionDesignC
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionDesignD":
								return (
									<QuestionDesignD
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionDesignE":
								return (
									<QuestionDesignE
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionDesignF":
								return (
									<QuestionDesignF
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionDesignG":
								return (
									<QuestionDesignG
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionDesignH":
								return (
									<QuestionDesignH
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionDesignI":
								return (
									<QuestionDesignI
										question={question}
										setQuestionId={setQuestionId}
										totalSteps={stepsCount}
										step={step}
										setStep={setStep}
										history={history}
										setHistory={setHistory}
										topicTitle={topicTitle}
									/>
								);
							case "questionIcon":
								return <QuestionsIconChoices />;
						}
					})()}
				</>
			)}
		</>
	);
};

export default QuestionsBase;
