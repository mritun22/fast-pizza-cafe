import { useSelector, useDispatch } from "react-redux";

import { formatCurrency } from "../../utils/helpers.js";
import { addItem, selectPizzaQuantity } from "../cart/cartSlice.js";

import UpdateItemQuantity from "../cart/UpdateItemQuantity.jsx";
import Button from "../../common-ui/Button.jsx";
//


function MenuItem({ pizza }) {
	const { id, imageUrl, name, unitPrice, ingredients, soldOut } = pizza;

	const pizzaQty = useSelector((store) => selectPizzaQuantity(store, id));
	const dispatch = useDispatch();

	return (
		<li className="flex gap-x-4 py-2 sm:py-4">
			<img src={imageUrl} alt={name} className={ `h-24 sm:h-32${ soldOut ? " opacity-40 grayscale" : "" }` } />
			
			<div className="flex flex-col grow text-sm sm:text-lg">
				<p className="font-semibold">{name}</p>
				<p className="mb-auto italic capitalize">
					{ ingredients.join(', ') }
				</p>
				<div className="flex items-center justify-between">
					{ !soldOut ?
						<>
							<p className="font-semibold">{ formatCurrency(unitPrice) }</p>
							{ (pizzaQty === 0) ?
								<Button
									type="small"
									handleClick={ () => {
										dispatch(addItem(id, name, unitPrice));
									} }
								>
									Add to cart
								</Button>
								:
								<UpdateItemQuantity
									id={id}
									quantity={pizzaQty}
								/>
							}
						</> :
						<p className="text-sm font-medium uppercase text-stone-500 sm:text-base">Sold out</p>
					}
				</div>
			</div>
		</li>
	);
}

export default MenuItem;
