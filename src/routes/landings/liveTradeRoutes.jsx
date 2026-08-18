import LiveTradeLayout from "../../layouts/LiveTradeLayout";
import { LiveTradeIndex } from "../../pages/index";

export const liveTradeLandingRoutes = {
	path: "",
	element: <LiveTradeLayout />,
	children: [
		{
			path: "live-trade",
			element: <LiveTradeIndex />,
		},
	],
};
