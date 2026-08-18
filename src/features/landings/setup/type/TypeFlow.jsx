import { useSelector } from "react-redux";
import TypeDesignFlow from "../../../common/landings/setup/type/TypeDesignFlow";

const TypeFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	return (
		<TypeDesignFlow
			baseUrl={`landings/setup`}
			landingName={landingName}
			currentStep={1}
			totalSteps={5}
		/>
	);
};

export default TypeFlow;
