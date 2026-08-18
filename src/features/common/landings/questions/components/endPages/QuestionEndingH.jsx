import { useEffect } from "react";

const QuestionEndingH = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-gray");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-gray");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<>
			<div className="question-body flex-1 items-center p-0 bg-dot">
				<div className="padding-10">
					<div className="card border-none">
						<div className="card-body">
							<div className="question-title">کوییز تمام شد!</div>
							<div className="question-description">کوییز امروز جالب و چالش‌برانگیز بود. سؤالات متنوعی داشت و باعث شد با دقت بیشتری فکر کنیم.</div>
							<button className="button button-black border-radius-48 w-100 mt-30">عضویت در کانال</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default QuestionEndingH;
