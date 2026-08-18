import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { brokersService } from "../../services/brokersService";

//#region BrokersList

export const getCryptoRegisterBrokersList = createAsyncThunk("brokers/getCryptoRegisterBrokersList", async () => {
	const response = await brokersService.getBrokersList("crypto", "register");
	return response.data;
});

export const getForexRegisterBrokersList = createAsyncThunk("brokers/getForexRegisterBrokersList", async () => {
	const response = await brokersService.getBrokersList("forex", "register");
	return response.data;
});

export const getForexCodeBrokersList = createAsyncThunk("brokers/getForexCodeBrokersList", async () => {
	const response = await brokersService.getBrokersList("forex", "code");
	return response.data;
});

//#endregion

const initialState = {
	cryptoRegisterBrokers: {
		data: null,
		status: "idle",
		error: null,
	},
	forexRegisterBrokers: {
		data: null,
		status: "idle",
		error: null,
	},
	forexCodeBrokers: {
		data: null,
		status: "idle",
		error: null,
	},
};

const brokerSlice = createSlice({
	name: "broker",
	initialState,
	reducers: {
		resetBrokersState: (state) => {
			state.cryptoRegisterBrokers.data = null;
			state.cryptoRegisterBrokers.status = "idle";
			state.cryptoRegisterBrokers.error = null;
			state.forexRegisterBrokers.data = null;
			state.forexRegisterBrokers.status = "idle";
			state.forexRegisterBrokers.error = null;
			state.forexCodeBrokers.data = null;
			state.forexCodeBrokers.status = "idle";
			state.forexCodeBrokers.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(getCryptoRegisterBrokersList.pending, (state) => {
				state.cryptoRegisterBrokers.status = "loading";
				state.cryptoRegisterBrokers.error = null;
			})
			.addCase(getCryptoRegisterBrokersList.fulfilled, (state, action) => {
				state.cryptoRegisterBrokers.status = "completed";
				state.cryptoRegisterBrokers.data = action.payload.brokersList;
				state.cryptoRegisterBrokers.error = null;
			})
			.addCase(getCryptoRegisterBrokersList.rejected, (state, action) => {
				state.cryptoRegisterBrokers.status = "error";
				state.cryptoRegisterBrokers.error = action.payload;
			})
			.addCase(getForexRegisterBrokersList.pending, (state) => {
				state.forexRegisterBrokers.status = "loading";
				state.forexRegisterBrokers.error = null;
			})
			.addCase(getForexRegisterBrokersList.fulfilled, (state, action) => {
				state.forexRegisterBrokers.status = "completed";
				state.forexRegisterBrokers.data = action.payload.brokersList;
				state.forexRegisterBrokers.error = null;
			})
			.addCase(getForexRegisterBrokersList.rejected, (state, action) => {
				state.forexRegisterBrokers.status = "error";
				state.forexRegisterBrokers.error = action.payload;
			})
			.addCase(getForexCodeBrokersList.pending, (state) => {
				state.forexCodeBrokers.status = "loading";
				state.forexCodeBrokers.error = null;
			})
			.addCase(getForexCodeBrokersList.fulfilled, (state, action) => {
				state.forexCodeBrokers.status = "completed";
				state.forexCodeBrokers.data = action.payload.brokersList;
				state.forexCodeBrokers.error = null;
			})
			.addCase(getForexCodeBrokersList.rejected, (state, action) => {
				state.forexCodeBrokers.status = "error";
				state.forexCodeBrokers.error = action.payload;
			});
	},
});

export const { resetBrokersState } = brokerSlice.actions;
export default brokerSlice.reducer;
