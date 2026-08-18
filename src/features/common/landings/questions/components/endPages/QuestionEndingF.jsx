import { useEffect } from "react";

const QuestionEndingF = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-sea-green");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-sea-green");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<>
			<div className="question-header bg-mint-cream flex-none p-0">
				<div className="steps-f">
					<div className="step">
						<div className="step-container">
							<div className="step-progress w-100"></div>
						</div>
					</div>
					<div className="number">
						<span className="current">اتمام</span>
					</div>
				</div>
			</div>
			<div className="question-body flex-1 padding-10-28 overflow-hidden items-center mt-10">
				<h2 className="question-title fs-32 text-invert fw-900">شما کوییز را با موفقیت به پایان رساندید!</h2>
				<div className="question-description color-light-white">شما کوییز را با موفقیت به پایان رساندید! سوالات جالب و چالش‌برانگیز بودند و شما با دقت به آن‌ها پاسخ دادید.</div>
				<button className="button button-yellow w-100 no-border border-radius-24 text-black mt-30">عضویت در کانال</button>
			</div>
		</>
	);
};

export default QuestionEndingF;
