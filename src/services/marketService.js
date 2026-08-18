import http from "./httpService";

const baseAddress = `${import.meta.env.VITE_API_BASE_URL}/market`;

export const marketService = {
	getUsdtPrices: () => http.get(baseAddress),
};
