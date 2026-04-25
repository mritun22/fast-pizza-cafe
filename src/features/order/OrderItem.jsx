import { formatCurrency } from "../../utils/helpers.js";
//


function OrderItem({ item, ingredients, isIngredientsLoading }) {
	const { quantity, name, totalPrice } = item;

	return (
		<li className="px-3 py-3 space-y-1 odd:bg-gray-200">
			<div className="flex items-center justify-between gap-x-3">
				<p>
					<span className="font-semibold">{ quantity }&times;</span> {name}
				</p>
				<p className="font-semibold">{formatCurrency(totalPrice)}</p>
			</div>
			{ !isIngredientsLoading
				? <p className="text-sm capitalize italic">{ ingredients.join(", ") }</p>
				: <p className="text-sm italic">Loading...</p>
			}
		</li>
	);
}

export default OrderItem;
