import { useDispatch, useSelector } from "react-redux";

import { selectUsername } from "../user/userSlice.js";
import { selectCart, clearCart } from "./cartSlice.js";

import LinkButton from "../../common-ui/LinkButton.jsx";
import Button from "../../common-ui/Button.jsx";
import CartItem from "./CartItem.jsx";
//


function Cart() {
	const username = useSelector(selectUsername);
	const cart = useSelector(selectCart);
	const dispatch = useDispatch();

	return (
		<section className="px-4 py-2 sm:px-8">
			<LinkButton	to="/menu">
				&larr; Back to menu
			</LinkButton>

			{ cart.length !== 0 &&
				<>
					<h2 className="mt-5 mb-4 font-semibold text-xl">Your cart, <span className="capitalize">{username}</span></h2>

					<ul className="mb-4">
						{ cart.map((item) => <CartItem key={item.pizzaId} item={item} />) }
					</ul>

					<div className="space-x-3">
						<Button type="primary" to="/order/new">Order Pizzas</Button>
						<Button type="secondary" handleClick={ () => dispatch(clearCart()) }>Clear cart</Button>
					</div>
				</>
			}

			{ cart.length === 0 && (
				<h2 className="mt-5 mb-4 font-semibold text-xl">Your cart is empty. Add some pizzas :)</h2>
			) }
		</section>
	);
}

export default Cart;