import { Helmet } from "react-helmet-async";
import BrokerFlow from "../../../features/landings/setup/broker/BrokerFlow";
import AuthorizedRouteContainer from "../../../containers/AuthorizedRouteContainer";

const Broker = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/landings/setup/login`}
				externalRedirect={false}>
				<BrokerFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Broker;
