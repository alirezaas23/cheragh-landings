import { Helmet } from "react-helmet-async";
import LoginFlow from "../../../features/landings/setup/login/LoginFlow";
import UnauthorizedRouteContainer from "../../../containers/UnauthorizedRouteContainer";

const Login = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<UnauthorizedRouteContainer redirectUrl={`/landings/setup/setup`}>
				<LoginFlow />
			</UnauthorizedRouteContainer>
		</>
	);
};

export default Login;
