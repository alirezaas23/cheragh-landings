import { Helmet } from "react-helmet-async";
import GuideFlow from "../../features/expert/guide/GuideFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Guide = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/expert/login`}
				externalRedirect={false}>
				<GuideFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Guide;
