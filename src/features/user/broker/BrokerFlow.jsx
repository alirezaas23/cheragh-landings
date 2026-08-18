import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import BrokerDesignFlow from "../../common/landings/setup/broker/BrokerDesignFlow";
import CheckUserAbilityContainer from "../../../containers/CheckUserAbilityContainer";

const BrokerFlow = () => {
	const landingName = import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	const { type, kind } = useParams();

	const navigate = useNavigate();

	useEffect(() => {
		if (type === "forex") {
			if (kind !== "code" && kind !== "register") {
				navigate("/user/setup");
			}
		} else if (type === "crypto") {
			if (kind !== "register") {
				navigate("/user/setup");
			}
		} else {
			navigate("/user/setup");
		}
	}, [type, kind, navigate]);

	return (
		<CheckUserAbilityContainer baseUrl={`user`}>
			<BrokerDesignFlow
				baseUrl={`user`}
				landingName={landingName}
				type={type}
				kind={kind}
				currentStep={3}
				totalSteps={5}
				showFull={false}
			/>
		</CheckUserAbilityContainer>
	);
};

export default BrokerFlow;
