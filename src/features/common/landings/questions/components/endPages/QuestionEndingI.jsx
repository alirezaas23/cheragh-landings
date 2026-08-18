import { useEffect } from "react";

const QuestionEndingI = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-blue-gradient");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-blue-gradient");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<>
			<div className="question-body items-center flex-1">
				<h2 className="question-title fs-32">متن عنوان اعلام نتیجه</h2>
				<div className="question-description">با چند سؤال ساده، چالشت در معامله و مسیر مناسب تریدت مشخص می‌شه</div>
				<button className="button button-white border-color-black-15 w-100 fw-800">عضویت در کانال</button>
			</div>
		</>
	);
};

export default QuestionEndingI;
