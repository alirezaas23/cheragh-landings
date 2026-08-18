import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import Cookies from "js-cookie";
import { Outlet } from "react-router-dom";
import { getLandingNameReducer, setLandingName } from "../redux/features/landingNameSlice";

// Resolves which landing/design to show for `topic` (POST /landings/current), once, and caches it
// in the `landing` cookie (Topic,Name — read by register/login for signup attribution).
const UserLastLandingContainer = ({ topic }) => {
	const landingNameState = useSelector((state) => state.landingName.landingName);
	const dispatch = useDispatch();

	useEffect(() => {
		if (landingNameState.data || landingNameState.status !== "idle") return;

		const cookie = Cookies.get("landing");
		if (cookie && cookie.startsWith(`${topic},`)) {
			dispatch(setLandingName(cookie.split(",")[1]));
		} else {
			dispatch(getLandingNameReducer({ topic }));
		}
	}, [landingNameState.data, landingNameState.status, topic, dispatch]);

	useEffect(() => {
		if (landingNameState.status === "completed" && landingNameState.data) {
			Cookies.set("landing", `${topic},${landingNameState.data}`, { expires: 30 });
		}
	}, [landingNameState.status, landingNameState.data, topic]);

	return <Outlet />;
};

export default UserLastLandingContainer;
