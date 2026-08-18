import { Helmet } from "react-helmet-async";
import TypeFlow from "../../../features/landings/setup/type/TypeFlow";
import AuthorizedRouteContainer from "../../../containers/AuthorizedRouteContainer";

const Type = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/landings/setup/login`}
				externalRedirect={false}>
				<TypeFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Type;
