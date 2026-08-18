import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import StatusDesignFlow from "../../common/landings/setup/status/StatusDesignFlow";

const StatusFlow = () => {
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

	return <StatusDesignFlow redirectUrl={`/expert/setup/forex/kind`} />;
};

export default StatusFlow;
