import http from "./httpService";

const baseAddress = `${import.meta.env.VITE_API_BASE_URL}/brokers`;

export const brokersService = {
	getBrokersList: (type, kind) => http.get(`${baseAddress}/${type}/${kind}`),
};
