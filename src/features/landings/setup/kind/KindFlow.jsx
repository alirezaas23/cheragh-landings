import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import KindDesignFlow from "../../../common/landings/setup/kind/KindDesignFlow";
import CheckUserAbilityContainer from "../../../../containers/CheckUserAbilityContainer";

const KindFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	const { type } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		if (type !== "forex") {
			navigate("/landings/setup/setup");
		}
	}, [type, navigate]);

	return (
		<CheckUserAbilityContainer baseUrl={`landings/setup`}>
			<KindDesignFlow
				landingName={landingName}
				baseUrl={`landings/setup`}
				hasBackButton={true}
				currentStep={2}
				totalSteps={5}
			/>
		</CheckUserAbilityContainer>
	);
};

export default KindFlow;
