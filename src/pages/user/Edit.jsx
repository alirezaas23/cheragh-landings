import { Helmet } from "react-helmet-async";
import EditFlow from "../../features/user/edit/EditFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Edit = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`https://cheragh.com/user/login`}
				externalRedirect={true}>
				<EditFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Edit;
