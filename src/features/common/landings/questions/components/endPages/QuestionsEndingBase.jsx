import QuestionLandingEndingA from "./QuestionLandingEndingA";
import QuestionLandingEndingB from "./QuestionLandingEndingB";

const QuestionsEndingBase = ({ imageName = "", mainTitle = "", description = "", buttonText = "", buttonAction, templateName = "" }) => {
	return (
		<>
			{(() => {
				if (templateName === "questionEndingA") {
					return (
						<QuestionLandingEndingA
							imageName={imageName}
							mainTitle={mainTitle}
							description={description}
							buttonText={buttonText}
							buttonAction={buttonAction}
						/>
					);
				} else if (templateName === "questionEndingB") {
					return (
						<QuestionLandingEndingB  />
					)
				}
			})()}
		</>
	);
};

export default QuestionsEndingBase;
