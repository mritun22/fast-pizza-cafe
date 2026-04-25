import { useSelector } from "react-redux";
import { Link } from "react-router";

import { selectTotalQuantity, selectOrderPrice } from "./cartSlice.js";
import { formatCurrency } from "../../utils/helpers.js";
//


function CartOverview() {
	const totalPizzas = useSelector(selectTotalQuantity);
	const orderPrice = useSelector(selectOrderPrice);

	// Do not show `CartOverview` in case there's no username or there's 0 pizza in the cart
	if (totalPizzas === 0) {
		return null;
	}

	return (
		<div
			className="flex items-center justify-between p-4 bg-stone-800 text-stone-200 text-sm uppercase sm:px-8 md:text-base"
		>
			{ !window.location.pathname.includes("/order/new") && 
				<p className="space-x-4 font-semibold text-stone-300 sm:space-x-6">
					<span>{totalPizzas} { totalPizzas === 1 ? "pizza" : "pizzas" }</span>
					<span>{ formatCurrency(orderPrice) }</span>
				</p>
			}

			{ (window.location.pathname !== "/cart") &&
				<Link to="cart">
					Open cart &rarr;
				</Link>
			}
		</div>
	);
}

export default CartOverview;