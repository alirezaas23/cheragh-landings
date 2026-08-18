import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const UnauthorizedRouteContainer = ({ children, redirectUrl }) => {
	const [returnChildren, setReturnChildren] = useState(null);
	const token = Cookies.get(import.meta.env.VITE_AUTH_COOKIE_NAME);

	const navigate = useNavigate();

	useEffect(() => {
		if (token) {
			navigate(redirectUrl);
		} else {
			setReturnChildren(true);
		}
	}, [token, redirectUrl, navigate]);

	if (returnChildren) {
		return children;
	}
};

export default UnauthorizedRouteContainer;
