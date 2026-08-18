const Steps = ({ step, totalSteps }) => {
	const steps = [];

	for (let i = 0; i < totalSteps; i++) {
		const newStep = {
			title: `سؤال ${i + 1}`,
			isActive: i + 1 === step,
		};

		steps.push(newStep);
	}

	return (
		<div className="steps-g">
			{steps.map((item, index) => (
				<div
					key={index}
					className={`step ${item.isActive ? "active" : ""}`}>
					{item.title}
				</div>
			))}
		</div>
	);
};

export default Steps;
