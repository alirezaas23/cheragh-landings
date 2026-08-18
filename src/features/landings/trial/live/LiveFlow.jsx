import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import LiveDeactive from "./status/deactive/LiveDeactive";
import LiveActive from "./status/active/LiveActive";

const LiveFlow = () => {
	const [noLive, setNoLive] = useState(false);

	const { token } = useParams();

	useEffect(() => {
		if (!token) {
			setNoLive(true);
		}
	}, [token]);

	if (noLive) {
		return <LiveDeactive />;
	} else {
		return <LiveActive token={token} />;
	}
};

export default LiveFlow;
