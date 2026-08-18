import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "react-loading-skeleton/dist/skeleton.css";

const UserSetupLayout = () => {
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

			<Outlet />
		</>
	);
};

export default UserSetupLayout;
