import { useEffect } from "react";

const QuestionEndingC = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-white");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-white");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<>
			<div className="question-header flex-none padding-32">
				<div className="steps">
					<div className="step active"></div>
					<div className="step active"></div>
					<div className="step active"></div>
					<div className="step active"></div>
					<div className="step active"></div>
				</div>
			</div>
			<div className="question-body flex-1 overflow-hidden items-center padding-y-24">
				<div className="question-image-box"></div>
				<h2 className="question-title fw-900">متن عنوان اعلام نتیجه</h2>
				<div className="question-description">با چند سؤال ساده، چالشت در معامله و مسیر مناسب تریدت مشخص می‌شه</div>
				<button className="button button-blue w-100 no-border text-black fw-800">عضویت در کانال</button>
			</div>
		</>
	);
};

export default QuestionEndingC;
