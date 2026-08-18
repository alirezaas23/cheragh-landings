import { useEffect } from "react";

const QuestionEndingG = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black-2");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black-2");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	return (
		<div className="d-flex flex-column h-100 bg-grid-2-full">
			<div className="question-header flex-none">
				<div className="steps-g">
					<div className="item logos justify-center">
						<img
							src="/content/images/logos/Cheragh-Yellow.svg"
							alt="Cheragh Logo"
						/>
						<img
							src="/content/images/logos/Cheragh-Text-White.svg"
							alt="Cheragh Logo"
						/>
					</div>
				</div>
			</div>
            <div className="question-body flex-1 items-center">
                <div className="question-title">
                    <p className="fs-32 fw-800">
                        متن عنوان اعلام نتیجه
                    </p>
                </div>
                <div className="question-description color-light-white">
                    با چند سؤال ساده، چالشت در معامله و مسیر مناسب تریدت مشخص می‌شه
                </div>
                <button className="button button-spring-green border-radius-6 fw-bold w-100">
                    عضویت در کانال
                </button>
            </div>
		</div>
	);
};

export default QuestionEndingG;
