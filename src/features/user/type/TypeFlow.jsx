import TypeDesignFlow from "../../common/landings/setup/type/TypeDesignFlow";

const TypeFlow = () => {
	const landingName = import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	return (
		<TypeDesignFlow
			baseUrl={`user`}
			landingName={landingName}
			currentStep={1}
			totalSteps={5}
		/>
	);
};

export default TypeFlow;
