import { Helmet } from "react-helmet-async";
import LiveFlow from "../../../features/landings/trial/live/LiveFlow";

const Live = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | لایو</title>
			</Helmet>
            <LiveFlow />
		</>
	);
};

export default Live;
