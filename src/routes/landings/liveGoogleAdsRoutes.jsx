import LiveGoogleAdsLayout from "../../layouts/LiveGoogleAdsLayout";
import { LiveGoogleAdsIndex } from "../../pages/index";

export const liveGoogleAdsLandingRoutes = {
	path: "",
	element: <LiveGoogleAdsLayout />,
	children: [
		{
			path: "live-google-ads",
			element: <LiveGoogleAdsIndex />,
		},
	],
};
