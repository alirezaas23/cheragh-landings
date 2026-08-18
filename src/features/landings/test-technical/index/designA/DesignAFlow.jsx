import { useState } from "react";
import { store } from "../../../../../redux/store";
import questionsList from "./Questions.json";
import QuestionsBase from "../../../../common/landings/questions/components/questions/QuestionsBase";
import DesignAEnding from "./DesignAEnding";

const DesignAFlow = () => {
	const [step, setStep] = useState(1);
	const [title, setTitle] = useState("");
	const [message, setMessage] = useState("");
	const [cta, setCta] = useState("");
	const [tips, setTips] = useState("");
	const [noLimit, setNoLimit] = useState(false);
	const [noStopLoss, setNoStopLoss] = useState(false);

	const handleFinished = () => {
		const finalAnswers = store.getState().answers.userAnswers.find((item) => item.topicTitle === "LandingA").answers;
		let score = 0;

		for (let i = 0; i < finalAnswers.length; i++) {
			const question = questionsList.questions.find((q) => q.id === finalAnswers[i].questionId);
			const answer = question.answers.find((a) => a.id === finalAnswers[i].answerId);
			if (answer.score) {
				score += answer.score;
			}

			if (question.stringId === "risk_per_trade") {
				if (answer.key === "no_sl") {
					setNoStopLoss(true);
				}
			} else if (question.stringId === "max_sl") {
				if (answer.key === "no_limit") {
					setNoLimit(true);
				}
			}
		}

		const targetBuckets = questionsList.buckets.find((item) => {
			const [min, max] = item.range;
			return score >= min && score <= max;
		});

		if (targetBuckets) {
			setTitle(targetBuckets.title);
			setMessage(targetBuckets.message);
			setCta(targetBuckets.cta);
			setTips(targetBuckets.tips);

			setStep(2);
		}
	};

	const stepsComponents = [
		<QuestionsBase
			topicTitle="LandingA"
			questionsList={questionsList.questions}
			stepsCount={11}
			questionTemplateName="questionCardFullGrid"
			setStep={setStep}
			handler={handleFinished}
		/>,
		<DesignAEnding
			title={title}
			message={message}
			cta={cta}
			tips={tips}
			noLimit={noLimit}
			noStopLoss={noStopLoss}
		/>,
	];

	return <>{stepsComponents[step - 1]}</>;
};

export default DesignAFlow;
