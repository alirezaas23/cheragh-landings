import { Helmet } from "react-helmet-async";
import StatusFlow from "../../features/user/status/StatusFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Status = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`https://cheragh.com/user/login`}
				externalRedirect={true}>
				<StatusFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Status;
