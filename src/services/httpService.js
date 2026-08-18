import axios from "axios";
import {
	getStoredAuthToken,
	setStoredAuthToken,
	removeStoredAuthToken,
	getStoredRefreshToken,
	setStoredRefreshToken,
	removeStoredRefreshToken,
} from "../utils/authTokenStorage";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

axios.defaults.headers.post["Content-Type"] = "application/json";

const initialToken = getStoredAuthToken();
if (initialToken) {
	axios.defaults.headers.common["Authorization"] = `Bearer ${initialToken}`;
}

const setAuthHeader = (token) => {
	if (token) {
		axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
	} else {
		delete axios.defaults.headers.common["Authorization"];
	}
};

const applyErrorMessage = (error) => {
	if (error.response && error.response.data && error.response.data.message) {
		error.message = error.response.data.message;
	}
	return error;
};

// Endpoints that must never trigger the auto-refresh loop.
const AUTH_PATHS = ["/auth/refresh", "/auth/login"];

// single-flight: while one refresh is in progress, all other 401s await the same promise.
let refreshPromise = null;

const doRefresh = async () => {
	const storedRefreshToken = getStoredRefreshToken();
	if (!storedRefreshToken) throw new Error("No refresh token available.");

	const res = await axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken: storedRefreshToken });
	const data = res.data?.data || res.data?.Data || res.data;

	const newAccessToken = data?.accessToken || data?.AccessToken;
	const newRefreshToken = data?.refreshToken || data?.RefreshToken;
	const refreshExpiration = data?.refreshTokenExpiration || data?.RefreshTokenExpiration;

	if (!newAccessToken) throw new Error("Missing access token in refresh response.");

	setStoredAuthToken(newAccessToken);
	setAuthHeader(newAccessToken);
	if (newRefreshToken) setStoredRefreshToken(newRefreshToken, refreshExpiration);

	return newAccessToken;
};

const handleSessionExpired = () => {
	removeStoredAuthToken();
	removeStoredRefreshToken();
	setAuthHeader("");
	// Route guards (AuthorizedRouteContainer) redirect to the right login on the next render.
	if (typeof window !== "undefined") window.location.reload();
};

axios.interceptors.response.use(
	(response) => response,
	async (error) => {
		const original = error.config;
		const status = error.response?.status;
		const url = original?.url || "";
		const isAuthPath = AUTH_PATHS.some((p) => url.includes(p));

		if (status === 401 && original && !original._retry && !isAuthPath) {
			original._retry = true;
			try {
				if (!refreshPromise) {
					refreshPromise = doRefresh().finally(() => {
						refreshPromise = null;
					});
				}
				const newAccessToken = await refreshPromise;
				original.headers = original.headers || {};
				original.headers["Authorization"] = `Bearer ${newAccessToken}`;
				return axios(original);
			} catch {
				handleSessionExpired();
				return Promise.reject(applyErrorMessage(error));
			}
		}

		return Promise.reject(applyErrorMessage(error));
	},
);

// Kept for authSlice: updates the default Authorization header (empty string clears it).
export const refreshToken = (token) => setAuthHeader(token);

export default {
	get: axios.get,
	post: axios.post,
	put: axios.put,
	delete: axios.delete,
};
