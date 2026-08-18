import { Helmet } from "react-helmet-async";
import KindFlow from "../../../features/landings/setup/kind/KindFlow";
import AuthorizedRouteContainer from "../../../containers/AuthorizedRouteContainer";

const Kind = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/landings/setup/login`}
				externalRedirect={false}>
				<KindFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Kind;
