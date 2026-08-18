import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import KindDesignFlow from "../../common/landings/setup/kind/KindDesignFlow";
import CheckUserAbilityContainer from "../../../containers/CheckUserAbilityContainer";

const KindFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_EXPERT_SETUP_DESIGN;

	const { type } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		if (type !== "forex") {
			navigate("/expert/setup/forex/kind");
		}
	}, [type, navigate]);

	return (
		<CheckUserAbilityContainer baseUrl={`expert`}>
			<KindDesignFlow
				landingName={landingName}
				baseUrl={`expert`}
				hasBackButton={false}
				currentStep={1}
				totalSteps={4}
			/>
		</CheckUserAbilityContainer>
	);
};

export default KindFlow;
