import { Helmet } from "react-helmet-async";
import RegisterFlow from "../../../features/landings/setup/register/RegisterFlow";
import UnauthorizedRouteContainer from "../../../containers/UnauthorizedRouteContainer";

const Register = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | فعال‌سازی</title>
			</Helmet>
			<UnauthorizedRouteContainer redirectUrl={`/landings/setup/setup`}>
				<RegisterFlow />
			</UnauthorizedRouteContainer>
		</>
	);
};

export default Register;
