import { useEffect } from "react";

const QuestionStartC = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-white");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-white");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<div className="design-c-start">
			<div className="question-body flex-1 items-end">
				<h2 className="question-title fw-800">آماده‌ای سطح تریدت رو بسنجی؟</h2>
				<div className="question-description">با چند سؤال ساده، چالشت در معامله و مسیر مناسب تریدت مشخص می‌شه</div>
				<button className="button button-blue w-100 no-border text-black">سطحت رو بسنج</button>
			</div>
		</div>
	);
};

export default QuestionStartC;
