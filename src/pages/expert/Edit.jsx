import { Helmet } from "react-helmet-async";
import EditFlow from "../../features/expert/edit/EditFlow";
import AuthorizedRouteContainer from "../../containers/AuthorizedRouteContainer";

const Edit = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<AuthorizedRouteContainer
				redirectUrl={`/expert/login`}
				externalRedirect={false}>
				<EditFlow />
			</AuthorizedRouteContainer>
		</>
	);
};

export default Edit;
