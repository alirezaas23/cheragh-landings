import { Helmet } from "react-helmet-async";
import StatusFlow from "../../../features/landings/setup/status/StatusFlow";
import AuthorizedRouteContainer from "../../../containers/AuthorizedRouteContainer";

const Status = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/landings/setup/login`}
				externalRedirect={false}>
				<StatusFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Status;
