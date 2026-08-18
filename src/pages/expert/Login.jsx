import { Helmet } from "react-helmet-async";
import LoginFlow from "../../features/expert/Login/LoginFlow";
import UnauthorizedRouteContainer from "../../containers/UnauthorizedRouteContainer";

const Login = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<UnauthorizedRouteContainer redirectUrl={`/expert/setup/forex/kind`}>
				<LoginFlow />
			</UnauthorizedRouteContainer>
		</>
	);
};

export default Login;
