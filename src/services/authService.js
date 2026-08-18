import http from "./httpService";

const baseAddress = `${import.meta.env.VITE_API_BASE_URL}/auth`;

export const authService = {
	// RegisterCommand: { EmailOrMobile, Password, PlatformSource, LandingSource?, RegisterSource?, ReferralCode? }
	register: ({ emailOrMobile, password, registerSource, platformSource, landingSource }) =>
		http.post(`${baseAddress}/register`, {
			EmailOrMobile: emailOrMobile,
			Password: password,
			PlatformSource: platformSource,
			LandingSource: landingSource,
			RegisterSource: registerSource,
			ReferralCode: null,
		}),
	// VerifyOtpCommand: { EmailOrMobile, OtpCode, Type } -> ApiResponse<{ tokens:{accessToken,refreshToken,refreshTokenExpiration} }>
	verifyCode: ({ emailOrMobile, code, type }) =>
		http.post(`${baseAddress}/verify-otp`, { EmailOrMobile: emailOrMobile, OtpCode: code, Type: type }),
	// google-auth -> ApiResponse<LoginResponse{ accessToken, refreshToken, refreshTokenExpiration, isRegister }>
	googleRegister: ({ token, registerSource, platformSource, landingSource }) =>
		http.post(`${baseAddress}/google-auth`, {
			Token: token,
			PlatformSource: platformSource,
			LandingSource: landingSource,
			RegisterSource: registerSource,
		}),
	// login -> ApiResponse<LoginResponse{ accessToken, refreshToken, refreshTokenExpiration }>
	login: ({ emailOrMobile, password }) =>
		http.post(`${baseAddress}/login`, { Email: emailOrMobile, Password: password }),
	// No dedicated resend endpoint; forgot-password re-sends an OTP (same as the user panel).
	resendVerifyCode: ({ emailOrMobile }) =>
		http.post(`${baseAddress}/forgot-password`, { EmailOrMobile: emailOrMobile }),
};
