/* eslint-disable react-refresh/only-export-components */

import { useEffect } from "react";
import { useFetcher, useLoaderData } from "react-router";

import { calcMinutesLeft, formatCurrency, formatDate } from "../../utils/helpers.js";
import { getOrder } from "../../services/apiRestaurant.js";
import UpdateOrder from "./UpdateOrder.jsx";
import OrderItem from "./OrderItem.jsx";
////


// Test ID: IIDSAT
// const order = {
// 	id: "ABCDEF",
// 	customer: "Jonas",
// 	phone: "123456789",
// 	address: "Arroios, Lisbon , Portugal",
// 	priority: true,
// 	estimatedDelivery: "2027-04-25T10:00:00",
// 	cart: [
// 		{
// 			pizzaId: 7,
// 			name: "Napoli",
// 			quantity: 3,
// 			unitPrice: 16,
// 			totalPrice: 48,
// 		},
// 		{
// 			pizzaId: 5,
// 			name: "Diavola",
// 			quantity: 2,
// 			unitPrice: 16,
// 			totalPrice: 32,
// 		},
// 		{
// 			pizzaId: 3,
// 			name: "Romana",
// 			quantity: 1,
// 			unitPrice: 15,
// 			totalPrice: 15,
// 		},
// 	],
// 	position: "-9.000,38.000",
// 	orderPrice: 95,
// 	priorityPrice: 19,
// };

function Order() {
	const fetcher = useFetcher();
	// console.log("Order fetcher", fetcher); // LOG

	const order = useLoaderData();

	const {
		id,
		customer,
		status,
		priority,
		priorityPrice,
		orderPrice,
		estimatedDelivery,
		cart,
	} = order;
	const deliveryIn = calcMinutesLeft(estimatedDelivery);

	useEffect(() => {
		// console.log("Order useEffect runs"); // LOG

		if (!fetcher.data && fetcher.state === "idle") {
			// console.log("useEffect IF runs") // LOG
			fetcher.load("/menu");
		}
	}, [fetcher]);


	return (
		<div className="px-4 py-8 space-y-8 sm:px-8">
			<section className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
				<h2 className="font-semibold text-xl">
					Order #{id} Status
				</h2>

				<div className="space-x-2">
					{ priority &&
						<span className="px-3 py-1 rounded-full bg-red-500 text-white font-medium text-sm uppercase tracking-wide">
							Priority
						</span>
					}
					<span className="px-3 py-1 rounded-full bg-green-500 text-white font-medium text-sm uppercase tracking-wide">
						{status} order
					</span>
				</div>
			</section>

			<article className="px-6 py-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-stone-300">
				<p className="font-semibold">
					{ deliveryIn >= 0
						? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
						: "Order should have arrived"
					}
				</p>
				<p className="text-xs text-gray-600">(Estimated delivery: { formatDate(estimatedDelivery) })</p>
			</article>

			<ul className="border-y-2 border-y-stone-300 divide-y-2 divide-stone-300">
				{ cart.map((item) => {
					return (
						<OrderItem
							key={item.pizzaId}
							item={item}
							ingredients={ fetcher.data?.find((el) => el.id === item.pizzaId).ingredients ?? [] }
							isIngredientsLoading={ fetcher.state === "loading" }
						/>
					);
				}) }
			</ul>

			<article className="px-6 py-6 space-y-2 bg-stone-300 text-sm">
				<p>Customer Name: { customer }</p>
				<p>Order Price: { formatCurrency(orderPrice) }</p>
				{ priority &&
					<p>20% Priority Charge: { formatCurrency(priorityPrice) }</p>
				}
				<p className="font-semibold text-base">To pay on delivery: { formatCurrency(orderPrice + priorityPrice) }</p>
			</article>

			{ (!priority && (deliveryIn >= 0)) && <UpdateOrder order={order} /> }
		</div>
	);
}

export async function orderLoader(loaderArg) {
	// console.log("orderLoader runs"); // LOG
	// console.log(loaderArg); // LOG

	const order = await getOrder(loaderArg.params.orderID);
	// console.log(order); // LOG

	return order;
}

export default Order;
