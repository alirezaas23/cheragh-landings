import { useSelector } from "react-redux";
import Cookies from "js-cookie";
import DesignAFlow from "../../../common/landings/setup/register/designA/DesignAFlow";
import DesignCFlow from "../../../common/landings/setup/register/designC/DesignCFlow";

const RegisterFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_USER_SETUP_DESIGN;

	const landingCookie = Cookies.get("landing");
	const platformSource = `Landing(${landingCookie ? landingCookie.split(",")[0] : "Setup"})`;
	const landingSource = landingCookie ? landingCookie.split(",")[1] : landingName;
	const landingTopic = landingCookie ? landingCookie.split(",")[0] : "Setup";

	if (landingName === "A") {
		return (
			<DesignAFlow
				baseUrl={`landings/setup`}
				redirectUrl={`/landings/setup/setup`}
				platformSource={platformSource}
				landingSource={landingSource}
				landingTopic={landingTopic}
			/>
		);
	}

	return (
		<DesignCFlow
			baseUrl={`landings/setup`}
			redirectUrl={`/landings/setup/setup`}
			platformSource={platformSource}
			landingSource={landingSource}
			landingTopic={landingTopic}
		/>
	);
};

export default RegisterFlow;
