import { useSelector } from "react-redux";
import Cookies from "js-cookie";
import DesignA from "../../common/landings/setup/login/DesignA";
import DesignC from "../../common/landings/setup/login/DesignC";

const LoginFlow = () => {
	const resolvedDesign = useSelector((state) => state.landingName.landingName.data);
	const landingName = resolvedDesign || import.meta.env.VITE_DEFAULT_EXPERT_SETUP_DESIGN;

	const landingCookie = Cookies.get("landing");
	const platformSource = `Landing(${landingCookie ? landingCookie.split(",")[0] : "Expert"})`;
	const landingSource = landingCookie ? landingCookie.split(",")[1] : landingName;
	const landingTopic = landingCookie ? landingCookie.split(",")[0] : "Expert";

	if (landingName === "A") {
		return (
			<DesignA
				baseUrl={`expert`}
				redirectUrl={`/expert/setup/forex/kind`}
				platformSource={platformSource}
				landingSource={landingSource}
				landingTopic={landingTopic}
			/>
		);
	}

	return (
		<DesignC
			baseUrl={`expert`}
			redirectUrl={`/expert/setup/forex/kind`}
			platformSource={platformSource}
			landingSource={landingSource}
			landingTopic={landingTopic}
		/>
	);
};

export default LoginFlow;
