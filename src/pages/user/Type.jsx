import { Helmet } from "react-helmet-async";
import TypeFlow from "../../features/user/type/TypeFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Type = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`https://cheragh.com/user/login`}
				externalRedirect={true}>
				<TypeFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Type;
