import http from "./httpService";

const baseAddress = import.meta.env.VITE_API_BASE_URL;

export const userService = {
	// Submit a broker setup (ability). New API: POST /usersetups { Broker, BrokerCode, Setup }.
	addAbility: ({ brokerCode, broker, setup }) =>
		http.post(`${baseAddress}/usersetups`, { Broker: broker, BrokerCode: brokerCode, Setup: setup }),
	// List the current user's setups/abilities (also the source of setup status).
	getUserAbilities: () => http.get(`${baseAddress}/usersetups`),
	// Telegram deep-link token for the "waiting" status screen.
	telegramConnect: () => http.post(`${baseAddress}/profile/telegram-link-token`),
	// Expert account token (expert setup).
	getUserAbilityExpertToken: () => http.get(`${baseAddress}/usersetups/expert-token`),
	// Zoom/live session info. type = forexlive | cryptolive.
	getUserAbilityLiveToken: (type) => http.get(`${baseAddress}/lives/${type}/zoom-info`),
};
