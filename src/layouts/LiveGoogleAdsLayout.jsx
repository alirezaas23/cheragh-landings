import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const LiveGoogleAdsLayout = () => {
	return (
		<>
			<Toaster
				position="top-right"
				toastOptions={{ duration: 4000 }}
			/>

			<Outlet />
		</>
	);
};

export default LiveGoogleAdsLayout;
