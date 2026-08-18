import { HelmetProvider, Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const LuckyWheelLayout = () => {
	return (
		<>
			<Helmet>
				<link
					rel="stylesheet"
					href="/content/css/lucky-wheel.css?v=1.0.0"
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

export default LuckyWheelLayout;
