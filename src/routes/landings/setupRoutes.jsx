import SetupLandingLayout from "../../layouts/SetupLandingLayout";
import {
	SetupLandingIndex,
	SetupLandingLogin,
	SetupLandingRegister,
	SetupLandingType,
	SetupLandingKind,
	SetupLandingBroker,
	SetupLandingGuide,
	SetupLandingEdit,
	SetupLandingStatus,
} from "../../pages/index";

export const setupLandingRoutes = {
	path: "setup",
	element: <SetupLandingLayout />,
	children: [
		{
			path: "",
			element: <SetupLandingIndex />,
		},
		{
			path: "register",
			element: <SetupLandingRegister />,
		},
		{
			path: "login",
			element: <SetupLandingLogin />,
		},
		{
			path: "setup/:type?",
			element: <SetupLandingType />,
		},
		{
			path: "setup/:type/kind/:kind?",
			element: <SetupLandingKind />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker?",
			element: <SetupLandingBroker />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/guide",
			element: <SetupLandingGuide />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/edit",
			element: <SetupLandingEdit />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/status",
			element: <SetupLandingStatus />,
		},
	],
};
