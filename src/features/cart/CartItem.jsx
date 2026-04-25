import { useDispatch } from "react-redux";

import { formatCurrency } from "../../utils/helpers.js";
import { deleteItem } from "./cartSlice.js";
import UpdateItemQuantity from "./UpdateItemQuantity.jsx";
import Button from "../../common-ui/Button.jsx";
//


function CartItem({ item }) {
	const { pizzaId, name, quantity, totalPrice } = item;
	const dispatch = useDispatch();

	return (
		<li className="py-3 border-b-2 border-b-stone-300 sm:flex sm:items-center sm:justify-between">
			<p className="mb-1.5 sm:mb-0">
				<span className="font-semibold">{ quantity }</span>&times; {name}
			</p>
			<div className="flex items-center justify-between sm:gap-x-6">
				<p className="text-sm font-semibold">
					{ formatCurrency(totalPrice) }
				</p>
				<div className="flex items-center gap-x-4">
					<UpdateItemQuantity
						id={pizzaId}
						quantity={quantity}
					/>
					<Button
						type="small"
						handleClick={ () => {
							dispatch(deleteItem(pizzaId));
						} }
					>
						Delete
					</Button>
				</div>
			</div>
		</li>
	);
}

export default CartItem;