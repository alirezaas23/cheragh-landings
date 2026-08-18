import { Helmet } from "react-helmet-async";
import GuideFlow from "../../features/user/guide/GuideFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Guide = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`https://cheragh.com/user/login`}
				externalRedirect={true}>
				<GuideFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Guide;
