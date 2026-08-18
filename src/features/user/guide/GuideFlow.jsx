import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import GuideDesignFlow from "../../common/landings/setup/guide/GuideDesignFlow";
import CheckUserAbilityContainer from "../../../containers/CheckUserAbilityContainer";

const GuideFlow = () => {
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
			<GuideDesignFlow
				landingName={landingName}
				baseUrl={`user`}
				currentStep={4}
				totalSteps={5}
			/>
		</CheckUserAbilityContainer>
	);
};

export default GuideFlow;
