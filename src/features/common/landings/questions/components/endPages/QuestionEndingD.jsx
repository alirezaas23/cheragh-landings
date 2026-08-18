import { useEffect } from "react";

const QuestionEndingD = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black-gradient");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black-gradient");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<div className="h-100 d-flex flex-column bg-grid-full">
			<div className="question-body flex-1">
				<div className="question-title flex-none fs-32 mw-100">
					<p className="fw-800 fs-32">
						شما <span className="text-blue">کوییز</span> را تمام کردید!
					</p>
				</div>
				<div className="question-description color-muted">کارت عالی بود! کوییز رو تموم کردی. یادت نره دانشت رو به دوستانت نشون بدی!</div>
			</div>
			<div className="question-footer">
				<button className="button button-dark-blue w-100">سطحت رو بسنج</button>
			</div>
		</div>
	);
};

export default QuestionEndingD;
