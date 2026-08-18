import { Helmet } from "react-helmet-async";
import RegisterFlow from "../../features/expert/register/RegisterFlow";
import UnauthorizedRouteContainer from "../../containers/UnauthorizedRouteContainer";

const Register = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<UnauthorizedRouteContainer redirectUrl={`/expert/setup/forex/kind`}>
				<RegisterFlow />
			</UnauthorizedRouteContainer>
		</>
	);
};

export default Register;
