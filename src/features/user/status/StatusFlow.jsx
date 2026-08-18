import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import StatusDesignFlow from "../../common/landings/setup/status/StatusDesignFlow";

const StatusFlow = () => {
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

	return <StatusDesignFlow redirectUrl={`/user/setup`} />;
};

export default StatusFlow;
