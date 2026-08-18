import TrialLayout from "../../layouts/TrialLayout";
import { TrialIndex, TrialLive } from "../../pages/index";

export const trialRoutes = {
	path: "trial",
	element: <TrialLayout />,
	children: [
		{
			path: "",
			element: <TrialIndex />,
		},
		{
			path: "live/:token",
			element: <TrialLive />,
		},
	],
};
