import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import Cookies from "js-cookie";
import DesignA from "../../../../common/landings/setup/login/DesignA";
import DesignC from "../../../../common/landings/setup/login/DesignC";

const LoginFlow = ({ onLogin }) => {
	const [landingName, setLandingName] = useState("");

	const trialLandingNameState = useSelector((state) => state.landingName.trialLandingName);

	useEffect(() => {
		if (trialLandingNameState.data && trialLandingNameState.status === "completed") {
			setLandingName(trialLandingNameState.data);
		}
	}, [trialLandingNameState.data, trialLandingNameState.status]);

	if (trialLandingNameState.status === "idle" || trialLandingNameState.status === "loading") {
		return (
			<div className="main-content">
				<div className="content-body">
					<div className="card">
						<Skeleton
							width="100%"
							height={500}
							borderRadius={24}
							style={{ lineHeight: "2" }}
						/>
					</div>
				</div>
			</div>
		);
	} else {
		const landingCookie = Cookies.get("landing");

		const platformSource = `Landing(${landingCookie ? landingCookie.split(",")[0] : "Trial"})`;
		const landingSource = landingCookie ? landingCookie.split(",")[1] : landingName;
		const landingTopic = landingCookie ? landingCookie.split(",")[0] : "Trial";

		if (landingName === "A") {
			return (
				<DesignA
					baseUrl={`landings/trial`}
					redirectUrl={`/landings/trial/live`}
					platformSource={platformSource}
					landingSource={landingSource}
					landingTopic={landingTopic}
					showTabPane={false}
					isNavigate={false}
					onLogin={onLogin}
				/>
			);
		} else if (landingName === "C") {
			return (
				<DesignC
					baseUrl={`landings/trial`}
					redirectUrl={`/landings/trial/live`}
					platformSource={platformSource}
					landingSource={landingSource}
					landingTopic={landingTopic}
					showTabPane={false}
					isNavigate={false}
					onLogin={onLogin}
				/>
			);
		}
	}
};

export default LoginFlow;
