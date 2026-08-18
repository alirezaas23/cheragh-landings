import { createSlice } from "@reduxjs/toolkit";
import { refreshToken } from "../../services/httpService";
import {
	getStoredAuthToken,
	setStoredAuthToken,
	removeStoredAuthToken,
	setStoredRefreshToken,
	removeStoredRefreshToken,
} from "../../utils/authTokenStorage";

const initialState = {
	token: getStoredAuthToken() || null,
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setToken: (state, action) => {
			const payload = action.payload;
			// payload may be a raw access-token string (legacy) or { accessToken, refreshToken, refreshTokenExpiration }
			const accessToken = typeof payload === "string" ? payload : payload?.accessToken;

			setStoredAuthToken(accessToken);
			if (payload && typeof payload === "object" && payload.refreshToken) {
				setStoredRefreshToken(payload.refreshToken, payload.refreshTokenExpiration);
			}

			state.token = accessToken;
			refreshToken(accessToken);
		},
		removeToken: (state) => {
			removeStoredAuthToken();
			removeStoredRefreshToken();
			state.token = null;
			refreshToken("");
		},
	},
});

export const { setToken, removeToken } = authSlice.actions;
export default authSlice.reducer;
