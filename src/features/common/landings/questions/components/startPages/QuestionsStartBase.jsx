import QuestionLandingStartA from "./QuestionLandingStartA";
import QuestionLandingStartB from "./QuestionLandingStartB";
import QuestionLandingStartC from "./QuestionLandingStartC";

const QuestionsStartBase = ({ title = "", imageName = "", mainTitle = "", description = "", buttonText = "", buttonAction, questionsStartTemplate = "" }) => {
	return (
		<>
			{(() => {
				if (questionsStartTemplate === "questionsStartA") {
					return (
						<QuestionLandingStartA
							title={title}
							imageName={imageName}
							mainTitle={mainTitle}
							description={description}
							buttonText={buttonText}
							buttonAction={buttonAction}
						/>
					);
				} else if (questionsStartTemplate === "questionsStartB") {
					return (
						<QuestionLandingStartB
							imageName={imageName}
							mainTitle={mainTitle}
							description={description}
							buttonText={buttonText}
							buttonAction={buttonAction}
						/>
					);
				} else if (questionsStartTemplate === "questionsStartC") {
					return (
						<QuestionLandingStartC
							imageName={imageName}
							mainTitle={mainTitle}
							description={description}
							buttonText={buttonText}
							buttonAction={buttonAction}
						/>
					);
				}
			})()}
		</>
	);
};

export default QuestionsStartBase;
