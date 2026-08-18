import { Helmet } from "react-helmet-async";
import GuideFlow from "../../../features/landings/setup/guide/GuideFlow";
import AuthorizedRouteContainer from "../../../containers/AuthorizedRouteContainer";

const Guide = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/landings/setup/login`}
				externalRedirect={false}>
				<GuideFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Guide;
