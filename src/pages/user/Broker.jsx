import { Helmet } from "react-helmet-async";
import BrokerFlow from "../../features/user/broker/BrokerFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Broker = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`https://cheragh.com/user/login`}
				externalRedirect={true}>
				<BrokerFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Broker;
