import Cookies from "js-cookie";

const AUTH_COOKIE = import.meta.env.VITE_AUTH_COOKIE_NAME || "CheraghAthTkn";
const REFRESH_COOKIE = `${AUTH_COOKIE}Rfr`;
const REFRESH_EXP_KEY = `${REFRESH_COOKIE}:exp`;

// ---- access token ----
export const getStoredAuthToken = () => Cookies.get(AUTH_COOKIE) || null;

export const setStoredAuthToken = (token) => {
	if (token) Cookies.set(AUTH_COOKIE, token, { expires: 14 });
};

export const removeStoredAuthToken = () => Cookies.remove(AUTH_COOKIE);

// ---- refresh token (session renewal; absolute 7-day validity server-side) ----
export const getStoredRefreshToken = () => {
	try {
		return Cookies.get(REFRESH_COOKIE) || window.localStorage.getItem(REFRESH_COOKIE) || null;
	} catch {
		return Cookies.get(REFRESH_COOKIE) || null;
	}
};

export const setStoredRefreshToken = (token, expiration) => {
	if (!token) return;
	Cookies.set(REFRESH_COOKIE, token, { expires: 14 });
	try {
		window.localStorage.setItem(REFRESH_COOKIE, token);
		if (expiration) window.localStorage.setItem(REFRESH_EXP_KEY, expiration);
	} catch { /* ignore storage errors */ }
};

export const removeStoredRefreshToken = () => {
	Cookies.remove(REFRESH_COOKIE);
	try {
		window.localStorage.removeItem(REFRESH_COOKIE);
		window.localStorage.removeItem(REFRESH_EXP_KEY);
	} catch { /* ignore storage errors */ }
};
