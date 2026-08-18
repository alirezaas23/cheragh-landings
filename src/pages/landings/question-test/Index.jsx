import { Helmet } from "react-helmet-async";
import QuestionBase from "../../../features/common/landings/questions/components/questions/QuestionsBase";
import QuestionsList from "../../../data/QuestionsList.json";

const Index = () => {
	const questions = QuestionsList.TraderEvaluation.questions;

	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | دیزاین سؤالات</title>
			</Helmet>
			<QuestionBase
				questionsList={questions}
				topicTitle="test"
				stepsCount={6}
				questionTemplateName="questionDesignI"
			/>
		</>
	);
};

export default Index;
