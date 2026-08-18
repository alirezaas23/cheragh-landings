import { Helmet } from "react-helmet-async";
import BrokerFlow from "../../features/expert/broker/BrokerFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const broker = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/expert/login`}
				externalRedirect={false}>
				<BrokerFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default broker;
