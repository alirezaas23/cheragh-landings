import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { userService } from "../../services/userService";

//#region Get User Abilities (GET /usersetups -> ApiResponse<List<UserSetupDto>>)

export const getUserAbilitiesList = createAsyncThunk("user/getUserAbilitiesList", async () => {
	const response = await userService.getUserAbilities();
	return response.data.data || response.data.Data || [];
});

//#endregion

const initialState = {
	abilities: {
		data: null,
		status: "idle",
		error: null,
		expire: null,
	},
	stage: {
		data: null,
		status: "idle",
		error: null,
	},
	landingName: {
		data: null,
		status: "idle",
		error: null,
	},
};

const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		resetUserAbilitiesState: (state) => {
			state.abilities.data = null;
			state.abilities.status = "idle";
			state.abilities.error = null;
			state.abilities.expire = null;
		},
		setUserAbilitiesDataState: (state, action) => {
			state.abilities.data = action.payload;
			state.abilities.status = "completed";
			state.abilities.expire = Date.now();
		},
		setStage: (state, action) => {
			state.stage.data = action.payload;
		},
		resetStage: (state) => {
			state.stage.data = null;
			state.stage.error = null;
			state.stage.status = "idle";
		},
		setLanding: (state, action) => {
			state.landingName.data = action.payload;
		},
		resetLanding: (state) => {
			state.landingName.data = null;
			state.landingName.status = "idle";
			state.landingName.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(getUserAbilitiesList.pending, (state) => {
				state.abilities.status = "loading";
				state.abilities.error = null;
			})
			.addCase(getUserAbilitiesList.fulfilled, (state, action) => {
				state.abilities.status = "completed";
				state.abilities.data = action.payload;
				state.abilities.expire = Date.now();
				state.abilities.error = null;
			})
			.addCase(getUserAbilitiesList.rejected, (state, action) => {
				state.abilities.status = "error";
				state.abilities.error = action.error?.message;
			});
	},
});

export const { resetUserAbilitiesState, setUserAbilitiesDataState, setStage, resetStage, setLanding, resetLanding } = userSlice.actions;
export default userSlice.reducer;
