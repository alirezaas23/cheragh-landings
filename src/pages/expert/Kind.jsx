import { Helmet } from "react-helmet-async";
import KindFlow from "../../features/expert/kind/KindFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Kind = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/expert/login`}
				externalRedirect={false}>
				<KindFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Kind;
