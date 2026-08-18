import LuckyWheelLayout from "../../layouts/LuckyWheelLayout";
import LuckyWheelLanding from "../../pages/landings/luckyWheel/pages/LuckyWheelLanding";

export const luckyWheelLandingRoutes = () => {
	const children = [];
	if (import.meta.env.DEV) {
		children.push({
			path: "lucky-wheel",
			element: <LuckyWheelLanding />,
		});
	}

	return {
		path: "",
		element: <LuckyWheelLayout />,
		children: children,
	};
};
