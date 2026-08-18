import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { isTokenExpired } from "../utils/isTokenExpired";
import { getStoredAuthToken, getStoredRefreshToken } from "../utils/authTokenStorage";
import { removeToken } from "../redux/features/authSlice";
import { resetBrokersState } from "../redux/features/brokerSlice";
import { resetUserAbilitiesState } from "../redux/features/userSlice";

const AuthorizedRouteContainer = ({ children, redirectUrl, externalRedirect }) => {
	const [returnChildren, setReturnChildren] = useState(null);

	const token = getStoredAuthToken();
	const refreshTokenPresent = Boolean(getStoredRefreshToken());

	const navigate = useNavigate();
	const dispatch = useDispatch();

	useEffect(() => {
		// An expired access token is still renewable while a refresh token exists — the httpService
		// interceptor refreshes on the first 401. Only force logout when there is no usable session.
		const accessValid = token && !isTokenExpired(token);
		const usableSession = accessValid || refreshTokenPresent;

		if (!usableSession) {
			dispatch(removeToken());
			dispatch(resetBrokersState());
			dispatch(resetUserAbilitiesState());

			if (externalRedirect) {
				window.location.href = redirectUrl;
			} else {
				navigate(redirectUrl);
			}
		} else {
			setReturnChildren(true);
		}
	}, [token, refreshTokenPresent, redirectUrl, externalRedirect, navigate, dispatch]);

	if (returnChildren) {
		return children;
	}
};

export default AuthorizedRouteContainer;
