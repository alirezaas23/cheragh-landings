import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "react-loading-skeleton/dist/skeleton.css";
import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getTrialLandingNameReducer } from "../redux/features/landingNameSlice";
import Cookies from "js-cookie";
import { setTrialLandingName } from "../redux/features/landingNameSlice";

const TrialLayout = () => {
	const requestDoneRef = useRef(false);

	const trialLandingNameState = useSelector((state) => state.landingName.trialLandingName);

	const dispatch = useDispatch();

	useEffect(() => {
		if (requestDoneRef.current) return;

		const landingCookie = Cookies.get("landing");

		if (!landingCookie || !landingCookie.startsWith("Trial")) {
			if (!trialLandingNameState.data && trialLandingNameState.status === "idle") {
				dispatch(getTrialLandingNameReducer());
				return;
			}
		} else {
			const splitLandingName = landingCookie.split(",")[1];
			dispatch(setTrialLandingName(splitLandingName));
			requestDoneRef.current = true;
			return;
		}

		if (trialLandingNameState.status === "completed" && trialLandingNameState.data) {
			Cookies.set("landing", `Trial,${trialLandingNameState.data}`, { expires: 30 });
			requestDoneRef.current = true;
		}
	}, [trialLandingNameState.data, trialLandingNameState.status, dispatch]);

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

			<Outlet />
		</>
	);
};

export default TrialLayout;
