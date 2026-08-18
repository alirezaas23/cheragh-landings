import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import GuideDesignFlow from "../../common/landings/setup/guide/GuideDesignFlow";
import CheckUserAbilityContainer from "../../../containers/CheckUserAbilityContainer";

const GuideFlow = () => {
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
			<GuideDesignFlow
				landingName={landingName}
				baseUrl={`expert`}
				currentStep={3}
				totalSteps={4}
			/>
		</CheckUserAbilityContainer>
	);
};

export default GuideFlow;
