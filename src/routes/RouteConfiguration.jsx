import { createBrowserRouter } from "react-router-dom";
import ErrorElement from "../containers/ErrorElement.jsx";
import { setupLandingRoutes } from "./landings/setupRoutes.jsx";
import { questionLandingRoutes } from "./landings/questionRoutes.jsx";
import { liveTradeLandingRoutes } from "./landings/liveTradeRoutes.jsx";
import { luckyWheelLandingRoutes } from "./landings/luckyWheelRoutes.jsx";
import { trialRoutes } from "./landings/trialRoutes.jsx";
// import { financialRoutes } from "./landings/financialRoutes.jsx";
import { commonRoutes } from "./common/commonRoutes.jsx";
// import { userSetupRoutes } from "./setups/userSetupRoutes.jsx";
import { expertSetupRoutes } from "./setups/expertSetupRoutes.jsx";
import { liveGoogleAdsLandingRoutes } from "./landings/liveGoogleAdsRoutes.jsx";
import MainLayout from "../layouts/MainLayout.jsx";

const router = createBrowserRouter([
	{
		element: <MainLayout />,
		errorElement: <ErrorElement />,
		children: [
			{
				element: "",
				children: [
					{
						path: "landings",
						children: [
							setupLandingRoutes,
							questionLandingRoutes(),
							liveTradeLandingRoutes,
							luckyWheelLandingRoutes(),
							liveGoogleAdsLandingRoutes,
							trialRoutes,
							// financialRoutes
						],
					},

					// userSetupRoutes,
					expertSetupRoutes,
					commonRoutes,
				],
			},
		],
	},
]);

export default router;
