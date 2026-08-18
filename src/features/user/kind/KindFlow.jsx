import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import KindDesignFlow from "../../common/landings/setup/kind/KindDesignFlow";
import CheckUserAbilityContainer from "../../../containers/CheckUserAbilityContainer";

const KindFlow = () => {
	const landingName = import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	const { type } = useParams();

	const navigate = useNavigate();

	useEffect(() => {
		if (type !== "forex") {
			navigate("/user/setup");
		}
	}, [type, navigate]);

	return (
		<CheckUserAbilityContainer baseUrl={`user`}>
			<KindDesignFlow
				landingName={landingName}
				baseUrl={`user`}
				hasBackButton={true}
				currentStep={2}
				totalSteps={5}
			/>
		</CheckUserAbilityContainer>
	);
};

export default KindFlow;
