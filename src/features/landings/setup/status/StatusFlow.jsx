import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import StatusDesignFlow from "../../../common/landings/setup/status/StatusDesignFlow";

const StatusFlow = () => {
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

	return <StatusDesignFlow redirectUrl={`/landings/setup/setup`} />;
};

export default StatusFlow;
