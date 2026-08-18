import http from "./httpService";

const baseAddress = `${import.meta.env.VITE_API_BASE_URL}/trials`;

export const trialService = {
	// GET /trials/live/{token} -> ApiResponse<TrialLiveDto{ signature, sdkKey, meetingNumber, passWord, userName, userEmail }>
	getLive: (token) => http.get(`${baseAddress}/live/${token}`),
	// POST /trials/log { token, type }
	addLog: ({ token, type }) => http.post(`${baseAddress}/log`, { token, type }),
};
