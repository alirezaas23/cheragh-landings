import { useEffect } from "react";

const QuestionsVertical = () => {
	useEffect(() => {
		document.getElementsByClassName("main-container")[0].classList.add("p-0");

		return () => {
			document.getElementsByClassName("main-container")[0].classList.remove("p-0");
		};
	}, []);

	return (
		<div className="centered-container">
			<div className="question-container">
				<div className="question-header">
					<div className="steps">
						<div className="step active"></div>
						<div className="step active"></div>
						<div className="step"></div>
						<div className="step"></div>
						<div className="step"></div>
					</div>
					<div className="question-title">
						<p>فرض کن وارد یک معامله شده‌ای که ۵٪ در سود است. بازار نوسانی شده. چه می‌کنی؟</p>
					</div>
				</div>
				<div className="question-body">
					<div className="w-100">
						<div className="grid">
							<div className="answer-list disable-select item">
								<div className="number-div">
									<span>۱</span>
								</div>
								<span>الگوی سر و شانه</span>
							</div>
							<div className="answer disable-select item">
								<div className="number-div">
									<span>۲</span>
								</div>
								<span>الگوی مثلث</span>
							</div>
							<div className="answer disable-select item">
								<div className="number-div">
									<span>۳</span>
								</div>
								<span>الگوی پرجم</span>
							</div>
							<div className="answer disable-select item">
								<div className="number-div">
									<span>۴</span>
								</div>
								<span>الگوی روند معکوس</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default QuestionsVertical;
