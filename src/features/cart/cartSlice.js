import { createSlice } from "@reduxjs/toolkit";
//


// `cart` slice shape
// const fakeCart = [
// 	{
// 		pizzaId: 12,
// 		name: 'Mediterranean',
// 		quantity: 2,
// 		unitPrice: 16,
// 		totalPrice: 32,
// 	},
// 	{
// 		pizzaId: 6,
// 		name: 'Vegetale',
// 		quantity: 1,
// 		unitPrice: 13,
// 		totalPrice: 13,
// 	},
// 	{
// 		pizzaId: 11,
// 		name: 'Spinach and Mushroom',
// 		quantity: 1,
// 		unitPrice: 15,
// 		totalPrice: 15,
// 	},
// ];

const initialState_Cart = {
	cart: [],
};

const cart = createSlice({
	name: "cart",
	initialState: initialState_Cart,
	reducers: {
		addItem: {
			prepare(id, name, unitPrice) {
				return {
					payload: { id, name, unitPrice },
				};
			},
			reducer(state, action) {
				state.cart.push({
					pizzaId: action.payload.id,
					name: action.payload.name,
					quantity: 1,
					unitPrice: action.payload.unitPrice,
					totalPrice: action.payload.unitPrice,
				});
			},
		},
		deleteItem(state, action) {
			state.cart.splice(
				state.cart.findIndex((item) => item.pizzaId === action.payload), 
				1);
		},
		updateItem: {
			prepare(id, newQuantity) {
				return { payload: {id, newQuantity} };
			},
			reducer(state, action) {
				let itemIndex = state.cart.findIndex((item) => item.pizzaId === action.payload.id);
				
				state.cart[itemIndex].quantity = action.payload.newQuantity;
				state.cart[itemIndex].totalPrice = state.cart[itemIndex].unitPrice * action.payload.newQuantity;
			},
		},
		clearCart(state) {
			state.cart = [];
		}
	},
});


function selectCart(store) {
	return store.cart.cart;
}

// This function will be called by the CB of `useSelector` which will just take `store` as arg
function selectPizzaQuantity(store, id) {
	let pizzaIndex = store.cart.cart.findIndex((item) => item.pizzaId === id);
	if (pizzaIndex === -1) return 0;

	return store.cart.cart[pizzaIndex].quantity;
}

function selectTotalQuantity(store) {
	return store.cart.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function selectOrderPrice(store) {
	return store.cart.cart.reduce((sum, item) => sum + item.totalPrice, 0);
}


export const { addItem, deleteItem, updateItem, clearCart } = cart.actions;
export default cart.reducer;
export { selectCart, selectPizzaQuantity, selectTotalQuantity, selectOrderPrice };