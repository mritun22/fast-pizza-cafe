import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../services/apiGeocoding.js";
//


function getPosition() {
	return new Promise(function (resolve, reject) {
		navigator.geolocation.getCurrentPosition(resolve, reject);
	});
}

async function fetchAddress() {
	// 1) We get the user's geolocation position
	const positionObj = await getPosition();
	const position = {
		latitude: positionObj.coords.latitude,
		longitude: positionObj.coords.longitude,
	};

	// 2) Then we use a reverse geocoding API to get a description of the user's address, so we can display it the order form, so that the user can correct it if wrong
	const addressObj = await getAddress(position);
	const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;

	// 3) Then we return an object with the data that we are interested in
	return { position, address };
}


export const addressThunk = createAsyncThunk(
	"user/address",
	async function (_, thunkAPI) {
		try {
			return await fetchAddress();
		}
		catch(err) {
			console.log(err); // LOG
			return thunkAPI.rejectWithValue(err.message);
		}
	} 
);

const initialState_User = {
	username: "",
	location: {},
	address: "",
	addressLoading: false,
	addressError: "",
};

const user = createSlice({
	name: "user",
	initialState: initialState_User,
	reducers: {
		updateName(state, action) {
			state.username = action.payload;
		},
	},
	extraReducers: function (builder) {
		builder.addCase(
			addressThunk.pending,
			(state) => {
				state.addressLoading = true;
				state.addressError = ""; // In case, there's any previous error
			}
		)
		.addCase(
			addressThunk.fulfilled,
			(state, action) => {
				state.location = action.payload.position;
				state.address = action.payload.address;
			}
		)
		.addCase(
			addressThunk.rejected,
			(state) => {
				state.addressError = "There was a problem getting your address. Please try again or enter your address manually.";
			}
		)
		.addMatcher(
			addressThunk.settled,
			(state) => {
				state.addressLoading = false;
			}
		)
	}
});

function selectUsername(store) {
	return store.user.username;
}

function selectUser(store) {
	return store.user;
}

export const { updateName } = user.actions;
export default user.reducer;
export { selectUsername, selectUser };