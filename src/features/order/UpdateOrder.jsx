/* eslint-disable react-refresh/only-export-components */

import { useFetcher } from "react-router";

import { updateOrder } from "../../services/apiRestaurant.js";
import Button from "../../common-ui/Button.jsx";
//


export default function UpdateOrder() {
	const fetcher = useFetcher();
	// console.log("UpdateOrder fetcher", fetcher); // LOG

	return (
		<fetcher.Form
			method="PATCH"
			className="text-right"
		>
			<Button type="primary" disabled={ (fetcher.state === "submitting") || (fetcher.state === "loading") }>
				Prioritize The Order
			</Button>
		</fetcher.Form>
	);
}

export async function updateOrderPriorityAction(actionArg) {
	const orderID = actionArg.params.orderID;
	const updateToPriorityOrder = { priority: true };

	await updateOrder(orderID, updateToPriorityOrder);
}