/* eslint-disable react-refresh/only-export-components */

import { useState } from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import store from "../../store.js";
import { addressThunk, selectUser } from "../user/userSlice.js";
import { selectCart, selectOrderPrice, clearCart } from "../cart/cartSlice.js";
import { createOrder } from "../../services/apiRestaurant.js";
import { formatCurrency } from "../../utils/helpers.js";

import LinkButton from "../../common-ui/LinkButton.jsx";
import Button from "../../common-ui/Button.jsx";
//


const isValidPhone = (str) =>
	/^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(str);

// const fakeCart = [
// 	{
// 		pizzaId: 12,
// 		name: "Mediterranean",
// 		quantity: 2,
// 		unitPrice: 16,
// 		totalPrice: 32,
// 	},
// 	{
// 		pizzaId: 6,
// 		name: "Vegetale",
// 		quantity: 1,
// 		unitPrice: 13,
// 		totalPrice: 13,
// 	},
// 	{
// 		pizzaId: 11,
// 		name: "Spinach and Mushroom",
// 		quantity: 1,
// 		unitPrice: 15,
// 		totalPrice: 15,
// 	},
// ];

function CreateOrder() {
	const [withPriority, setWithPriority] = useState(false);

	const dispatch = useDispatch();

	const { username, location, address, addressLoading, addressError } = useSelector(selectUser);
	const cart = useSelector(selectCart);
	const orderPrice = useSelector(selectOrderPrice);
	
	const navigation = useNavigation();
	const isSubmitting = (navigation.state === "submitting");

	const formErrors = useActionData();

	const priorityPrice = (withPriority ? Math.round(0.2 * orderPrice) : 0);

	function handleLocation(e) {
		e.preventDefault();
		dispatch(addressThunk());
	}


	if (cart.length === 0) {
		return (
			<div className="px-4 py-2 sm:px-8">
				<LinkButton	to="/menu">
					&larr; Back to menu
				</LinkButton>

				<h2 className="mt-5 mb-8 font-semibold text-xl">Your cart is empty. Add some pizzas :)</h2>
			</div>
		);
	}

	return (
		<div className="px-4 py-2 sm:px-8">
			<LinkButton	to="/menu">
				&larr; Back to menu
			</LinkButton>

			<h2 className="mt-5 mb-8 font-semibold text-xl">Ready to order? Let's go!</h2>

			{/* <Form method="POST" action="/order/new"> */}
			<Form method="POST" action="" className="space-y-6">
				<div className="flex flex-col gap-y-2 sm:flex-row sm:items-center">
					<label className="sm:basis-44">First Name</label>
					
					<input
						className="input"
						type="text"
						name="customer"
						defaultValue={username}
						minLength="3"
						maxLength="20"
						required
					/>
				</div>

				<div className="flex flex-col gap-y-2 sm:flex-row sm:items-center">
					<label className="sm:basis-44 sm:mb-auto sm:py-2">Phone number</label>
					
					<div className="w-full">
						<input
							className="input"
							type="tel"
							name="phone"
							required
						/>
						{ formErrors?.phone &&
							<p className="mt-2.5 p-2 rounded-lg bg-red-100 text-xs text-red-800">{ formErrors.phone }</p>
						}
					</div>
				</div>

				<div className="flex flex-col gap-y-2 sm:flex-row sm:items-center">
					<label className="sm:basis-44">Address</label>

					<div className="w-full">
					
						<div className="flex items-center gap-x-2">
							{/* `w-auto` OVERRIDES `w-full` in `input` class */}
							<input
								className="input w-auto grow disabled:cursor-not-allowed disabled:bg-stone-300"
								type="text"
								name="address"
								defaultValue={address}
								disabled={addressLoading}
								required
							/>

							{ !location.latitude && !location.longitude &&
								<Button
									type="small"
									disabled={addressLoading}
									handleClick={ (e) => handleLocation(e) }
								>
									Get Location
								</Button>
							}
						</div>

						{ addressError &&
							<p className="mt-2.5 p-2 rounded-lg bg-red-100 text-xs text-red-800">{ addressError }</p>
						}
					</div>
				</div>

				<div className="flex items-center gap-x-3">
					<input
						className="h-6 w-6 accent-yellow-400 focus:outline-yellow-400 focus:outline-4 focus:outline-offset-2"
						type="checkbox"
						id="priority"
						name="priority"
						value={ (withPriority === true) && "on" }
						onChange={ () => setWithPriority(!withPriority) }
					/>
					
					<label htmlFor="priority" className="font-medium">Want to give your order priority?</label>
				</div>

				<div className="px-6 py-6 space-y-2 bg-stone-300 text-sm">
					<p>Order Price: { formatCurrency(orderPrice) }</p>
					
					{ withPriority &&
						<p>20% Priority Charge: { formatCurrency(priorityPrice) }</p>
					}
					
					<p className="font-semibold text-base">To pay on delivery: { formatCurrency(orderPrice + priorityPrice) }</p>
				</div>

				<div>
					<input
						type="hidden"
						name="cart"
						value={ JSON.stringify(cart) }
					/>

					<input
						type="hidden"
						name="location"
						value={ JSON.stringify(location) }
					/>
					
					<Button type="primary" disabled={ isSubmitting || addressLoading }>
						{ isSubmitting ? "Placing order..." : `Order now for ${ formatCurrency(orderPrice + priorityPrice) }` }
					</Button>
				</div>
			</Form>
		</div>
	);
}


export async function createOrderAction(actionArg) {
	// console.log(actionArg); // Same as `loaderArg` object passed to a `loader` function

	const formData = await actionArg.request.formData();
	const data = Object.fromEntries(formData);

	// console.log(data); // LOG

	const order = {
		...data,
		priority: (data.priority === "on"),
		cart: JSON.parse(data.cart),
		location: JSON.parse(data.location),
	};

	// console.log(order); // LOG

	const errors = {};
	if (!isValidPhone(order.phone)) {
		errors.phone = "Please enter valid phone no. We might need to reach to you for delivery!";
	}

	// `errors` returned will be consumed by `CreateOrder` comp using `useActionData`
	if (Object.keys(errors).length > 0) return errors;

	const newOrder = await createOrder(order);

	store.dispatch(clearCart());
	
	// Returns the `Response` object returned by `redirect` so that the `router` object can use it to redirect to that route that matches the URL
	return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
