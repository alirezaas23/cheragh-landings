import UserSetupLayout from "../../layouts/UserSetupLayout";
import { UserType, UserKind, UserBroker, UserGuide, UserEdit, UserStatus } from "../../pages/index";

export const userSetupRoutes = {
	path: "user",
	element: <UserSetupLayout />,
	children: [
		{
			path: "setup/:type?",
			element: <UserType />,
		},
		{
			path: "setup/:type/kind/:kind?",
			element: <UserKind />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker?",
			element: <UserBroker />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/guide",
			element: <UserGuide />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/edit",
			element: <UserEdit />,
		},
		{
			path: "setup/:type/kind/:kind/broker/:broker/status",
			element: <UserStatus />,
		},
	],
};
