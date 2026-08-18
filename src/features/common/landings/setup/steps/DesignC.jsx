const DesignC = ({ currentStep, totalSteps, handleReturn }) => {
	const steps = [];

	for (let i = 0; i < totalSteps; i++) {
		let newStep = {
			isActive: i + 1 <= currentStep,
			isFinalStep: i + 1 == currentStep,
		};

		steps.push(newStep);
	}

	return (
		<div className="steps-container disable-select">
			{handleReturn ? (
				<button
					className="back-button"
					onClick={handleReturn}>
					<img
						src="/content/images/icons/arrow-right.svg"
						alt="Arrow Right"
					/>
				</button>
			) : (
				<></>
			)}
			<div className="steps-list">
				{steps.map((item, index) => (
					<div
						key={index}
						className={`step ${item.isActive ? "active" : ""}`}>
						{item.isFinalStep ? (
							<span className="step-text">
								مرحله {currentStep} /{totalSteps}
							</span>
						) : (
							<></>
						)}
					</div>
				))}
			</div>
		</div>
	);
};

export default DesignC;
