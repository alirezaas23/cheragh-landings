const DesignA = ({ currentStep, totalSteps }) => {
	return (
		<div className="steps disable-select">
			<div className="steps-progress">
				<span
					className="progress"
					style={{ width: `${Math.floor((currentStep / totalSteps) * 100)}%` }}>
					{Math.floor((currentStep / totalSteps) * 100)}%
				</span>
			</div>
		</div>
	);
};

export default DesignA;
