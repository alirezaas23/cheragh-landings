import { HelmetProvider, Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "react-loading-skeleton/dist/skeleton.css";
import Cookies from "js-cookie";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getUserLandingName, resetLanding } from "../redux/features/userSlice";
import UserLastLandingContainer from "../containers/UserLastLandingContainer";

const SetupLandingLayout = () => {
	// const dispatch = useDispatch();
	// const userLandingNameState = useSelector((state) => state.user.landingName);
	// const landingNameState = useSelector((state) => state.landingName.landingName);
	// const token = useSelector((state) => state.auth.token);

	// useEffect(() => {
	// 	if (token) {
	// 		if (!userLandingNameState.data && userLandingNameState.status === "idle") {
	// 			dispatch(getUserLandingName({ topic: "Setup", landingName: landingNameState.data }));
	// 		} else if (userLandingNameState.data == null && userLandingNameState.status === "error") {
	// 			if (userLandingNameState.error) {
	// 				toast.error(userLandingNameState.error);
	// 			}
	// 		}

	// 		return () => {
	// 			if (userLandingNameState.status === "error") {
	// 				dispatch(resetLanding());
	// 			}
	// 		};
	// 	}
	// }, [dispatch, userLandingNameState, landingNameState, token]);

	return (
		<>
			<Helmet>
				<link
					rel="stylesheet"
					href="/content/css/setup-landing.css?v=3.0.8"
				/>
			</Helmet>
			<Toaster
				position="top-right"
				toastOptions={{ duration: 4000 }}
			/>

			<UserLastLandingContainer topic={`Setup`} />
		</>
	);
};

export default SetupLandingLayout;
