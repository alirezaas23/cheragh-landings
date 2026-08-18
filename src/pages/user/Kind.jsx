import { Helmet } from "react-helmet-async";
import KindFlow from "../../features/user/kind/KindFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Kind = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`https://cheragh.com/user/login`}
				externalRedirect={true}>
				<KindFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Kind;
