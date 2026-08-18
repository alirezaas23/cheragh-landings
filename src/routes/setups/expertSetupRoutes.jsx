import ExpertLayout from "../../layouts/ExpertLayout";
import { ExpertIndex, ExpertLogin, ExpertRegister, ExpertKind, ExpertBroker, ExpertGuide, ExpertEdit, ExpertStatus } from "../../pages/index";

export const expertSetupRoutes = {
	path: "expert",
	element: <ExpertLayout />,
	children: [
		{
			path: "",
			element: <ExpertIndex />,
		},
		{
			path: "register",
			element: <ExpertRegister />,
		},
		{
			path: "login",
			element: <ExpertLogin />,
		},
		{
			path: "setup/:type/kind/:kind?",
			element: <ExpertKind />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker?",
			element: <ExpertBroker />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/guide",
			element: <ExpertGuide />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/edit",
			element: <ExpertEdit />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/status",
			element: <ExpertStatus />,
		},
	],
};
