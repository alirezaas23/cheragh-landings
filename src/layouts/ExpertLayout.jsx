import { Helmet } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import "react-loading-skeleton/dist/skeleton.css";
import { useEffect } from "react";
import Cookies from "js-cookie";
import UserLastLandingContainer from "../containers/UserLastLandingContainer";

const ExpertLayout = () => {
	useEffect(() => {
		const refCookie = Cookies.get("ref");

		if (!refCookie) {
			Cookies.set("ref", "expert_landing", { expires: 30 });
		}
	}, []);

	return (
		<>
			<Helmet>
				<link
					rel="stylesheet"
					href="/content/css/setup-landing.css?v=3.0.8"
				/>
			</Helmet>
			<Toaster
				position="top-right"
				toastOptions={{ duration: 4000 }}
			/>

			<UserLastLandingContainer topic={`Expert`} />
		</>
	);
};

export default ExpertLayout;
