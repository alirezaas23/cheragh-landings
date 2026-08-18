import DesignA from "./designA/DesignA";
import DesignC from "./designC/DesignC";
import { useParams } from "react-router-dom";

const KindDesignFlow = ({ landingName, baseUrl, hasBackButton, currentStep, totalSteps }) => {
	const { type, kind } = useParams();

	const brokersStatuses = [
		{ text: "بله، بروکرم فعاله", value: "code" },
		{ text: "خیر، راهنماییم کنید بسازم", value: "register" },
	];

	if (landingName === "A") {
		return (
			<DesignA
				statuses={brokersStatuses}
				baseUrl={baseUrl}
				type={type}
				kind={kind}
				currentStep={currentStep}
				totalSteps={totalSteps}
				hasBackButton={hasBackButton}
			/>
		);
	} else if (landingName === "C") {
		return (
			<DesignC
				statuses={brokersStatuses}
				baseUrl={baseUrl}
				type={type}
				kind={kind}
				currentStep={currentStep}
				totalSteps={totalSteps}
				hasBackButton={hasBackButton}
			/>
		);
	}
};

export default KindDesignFlow;
