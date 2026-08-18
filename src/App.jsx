import { RouterProvider } from "react-router-dom";
import router from "./routes/RouteConfiguration";
import TagManager from "react-gtm-module";
// import { useEffect } from "react";

const App = () => {
	// useEffect(() => {
	// 	const tagManagerArgs = {
	// 		gtmId: "GTM-WMG8GD86",
	// 	};

	// 	if (import.meta.env.PROD) {
	// 		TagManager.initialize(tagManagerArgs);
	// 	}
	// }, []);

	return <RouterProvider router={router} />;
};

export default App;
