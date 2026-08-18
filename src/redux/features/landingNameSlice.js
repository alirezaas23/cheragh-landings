import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { landingService } from "../../services/landingService";

// POST /landings/current -> ApiResponse<string>; data is the landing/design name.
const unwrapName = (res) => res?.data?.data ?? res?.data?.Data ?? null;

//#region Get Landing Name

export const getLandingNameReducer = createAsyncThunk("user/getLandingNameReducer", async ({ topic, landingName = null }) => {
	const response = await landingService.getLandingName(topic, landingName);
	return unwrapName(response);
});

//#endregion

//#region Get Trial Landing Name

export const getTrialLandingNameReducer = createAsyncThunk("user/getTrialLandingNameReducer", async () => {
	const response = await landingService.getLandingName("Trial");
	return unwrapName(response);
});

//#endregion

const initialState = {
	landingName: {
		data: null,
		status: "idle",
		error: null,
	},
	trialLandingName: {
		data: null,
		status: "idle",
		error: null,
	},
};

const landingNameSlice = createSlice({
	name: "landingName",
	initialState: initialState,
	reducers: {
		setLandingName: (state, action) => {
			state.landingName.data = action.payload;
		},
		resetLandingName: (state) => {
			state.landingName.data = null;
			state.landingName.error = null;
			state.landingName.status = "idle";
			state.trialLandingName.data = null;
			state.trialLandingName.error = null;
			state.trialLandingName.status = "idle";
		},
		setTrialLandingName: (state, action) => {
			state.trialLandingName.data = action.payload;
			state.trialLandingName.status = "completed";
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(getLandingNameReducer.pending, (state) => {
				state.landingName.status = "loading";
				state.landingName.error = null;
			})
			.addCase(getLandingNameReducer.fulfilled, (state, action) => {
				state.landingName.status = "completed";
				state.landingName.data = action.payload;
			})
			.addCase(getLandingNameReducer.rejected, (state, action) => {
				state.landingName.status = "error";
				state.landingName.error = action.error?.message;
			})

			// Trial Landing Name
			.addCase(getTrialLandingNameReducer.pending, (state) => {
				state.trialLandingName.status = "loading";
				state.trialLandingName.error = null;
			})
			.addCase(getTrialLandingNameReducer.fulfilled, (state, action) => {
				state.trialLandingName.status = "completed";
				state.trialLandingName.data = action.payload;
			})
			.addCase(getTrialLandingNameReducer.rejected, (state, action) => {
				state.trialLandingName.status = "error";
				state.trialLandingName.error = action.error?.message;
			});
	},
});

export const { setLandingName, resetLandingName, setTrialLandingName } = landingNameSlice.actions;
export default landingNameSlice.reducer;
