import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import BrokerDesignFlow from "../../common/landings/setup/broker/BrokerDesignFlow";
import CheckUserAbilityContainer from "../../../containers/CheckUserAbilityContainer";

const BrokerFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_EXPERT_SETUP_DESIGN;

	const { type, kind } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		if (type !== "forex") {
			navigate("/expert/setup/forex/kind");
		}

		if (kind !== "code" && kind !== "register") {
			navigate("/expert/setup/forex/kind");
		}
	}, [type, kind, navigate]);

	return (
		<CheckUserAbilityContainer baseUrl={`expert`}>
			<BrokerDesignFlow
				baseUrl={"expert"}
				landingName={landingName}
				type={type}
				kind={kind}
				currentStep={2}
				totalSteps={4}
				showFull={true}
			/>
		</CheckUserAbilityContainer>
	);
};

export default BrokerFlow;
