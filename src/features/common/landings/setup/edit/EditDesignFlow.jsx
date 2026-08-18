import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import BrokersJsonData from "../../../../../data/brokers.json";
import DesignA from "./designA/DesignA";
import DesignC from "./designC/DesignC";

const EditDesignFlow = ({ landingName, baseUrl, currentStep, totalSteps }) => {
	const [targetBroker, setTargetBroker] = useState(null);
	const [loading, setLoading] = useState(true);

	const { type, kind, broker } = useParams();

	useEffect(() => {
		const replacedBroker = broker.replace("-", " ");
		const findBroker = BrokersJsonData.find((br) => br.value === replacedBroker);
		if (findBroker) {
			setTargetBroker(findBroker);
			setLoading(false);
		}
	}, [broker]);

	if (landingName === "A") {
		return (
			<DesignA
				baseUrl={baseUrl}
				type={type}
				kind={kind}
				broker={targetBroker}
				loading={loading}
				currentStep={currentStep}
				totalSteps={totalSteps}
			/>
		);
	} else if (landingName === "C") {
		return (
			<DesignC
				baseUrl={baseUrl}
				type={type}
				kind={kind}
				broker={targetBroker}
				loading={loading}
				currentStep={currentStep}
				totalSteps={totalSteps}
			/>
		);
	}
};

export default EditDesignFlow;
