const Steps = ({ step, totalSteps, handlePrevious }) => {
	return (
		<div className="steps-e">
			<div>
				<img
					src="/content/images/logos/logo-and-text.svg"
					alt="cheragh logo"
				/>
			</div>
			<div className="question">
				<div className="title">سؤالات</div>
				<div className="question-counter">
					{step} از {totalSteps}
				</div>
			</div>
			<div
				className="back-link"
				onClick={handlePrevious}>
				<span>بازگشت</span>
				<img
					src="/content/images/icons/arrow-left-blue.svg"
					alt="arrow left"
				/>
			</div>
		</div>
	);
};

export default Steps;
