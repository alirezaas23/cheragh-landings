import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/authSlice";
import userReducer from "./features/userSlice";
import brokerReducer from "./features/brokerSlice";
import answersReducer from "./features/answersSlice";
import landingNameReducer from "./features/landingNameSlice";

export const store = configureStore({
	reducer: {
		auth: authReducer,
		user: userReducer,
		broker: brokerReducer,
		answers: answersReducer,
		landingName: landingNameReducer,
	},
	devTools: import.meta.env.DEV,
});
