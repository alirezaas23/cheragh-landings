import QuestionLayout from "../../layouts/QuestionLayout";
import { TestTechnicalIndex, QuestionTestIndex } from "../../pages/index";

export const questionLandingRoutes = () => {
	const children = [
		{
			path: "test-technical",
			element: <TestTechnicalIndex />,
		},
	];

	if (import.meta.env.DEV) {
		children.push({
			path: "question-test",
			element: <QuestionTestIndex />,
		});
	}

	return {
		path: "",
		element: <QuestionLayout />,
		children: children,
	};
};
