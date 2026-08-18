import { useEffect } from "react";

const QuestionStartD = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black-gradient");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black-gradient");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<>
			<div className="question-body items-center flex-1">
				<div className="question-title">
					<p className="fw-800 fs-32">
						آماده ای سطح <span className="text-blue">تریدت</span> رو بسنجی؟
					</p>
				</div>
				<div className="question-description color-muted">با چند سؤال ساده، چالشت در معامله و مسیر مناسب تریدت مشخص می‌شه</div>
			</div>
			<div className="question-footer">
				<button className="button button-dark-blue w-100">سطحت رو بسنج</button>
			</div>
		</>
	);
};

export default QuestionStartD;
