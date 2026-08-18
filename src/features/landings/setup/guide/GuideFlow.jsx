import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import GuideDesignFlow from "../../../common/landings/setup/guide/GuideDesignFlow";
import CheckUserAbilityContainer from "../../../../containers/CheckUserAbilityContainer";

const GuideFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	const { type, kind } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		if (type === "forex") {
			if (kind !== "code" && kind !== "register") {
				navigate("/landings/setup/setup");
			}
		} else if (type === "crypto") {
			if (kind !== "register") {
				navigate("/landings/setup/setup");
			}
		} else {
			navigate("/landings/setup/setup");
		}
	}, [type, kind, navigate]);

	return (
		<CheckUserAbilityContainer baseUrl={`landings/setup`}>
			<GuideDesignFlow
				landingName={landingName}
				baseUrl={`landings/setup`}
				currentStep={4}
				totalSteps={5}
			/>
		</CheckUserAbilityContainer>
	);
};

export default GuideFlow;
