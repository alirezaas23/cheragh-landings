import http from "./httpService";

const baseAddress = `${import.meta.env.VITE_API_BASE_URL}/landings`;

export const landingService = {
	// POST /landings/current { topic, landingName? } -> ApiResponse<string> (the landing/design name).
	// Token-aware server-side: a logged-in user gets their previously-assigned landing for the topic
	// (sticky); an anonymous visitor gets an assigned one (A-B / least-visited).
	getLandingName: (topic, landingName = null) =>
		http.post(`${baseAddress}/current`, { topic, landingName }),
};
