import { Link } from "react-router";
//


const className = "rounded-full font-semibold tracking-wide uppercase text-stone-800 bg-yellow-400 hover:bg-yellow-300 focus:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-300 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:focus:ring-stone-300 transition-colors duration-300 cursor-pointer";

export default function Button({ children, type, to, handleClick, disabled }) {
	const styles = {
		small: `${className} px-3 py-2 text-xs md:px-4 md:py-2.5`,
		round: `${className} px-3 py-1.5 text-sm md:px-3.5 md:py-2`,
		primary: `${className} px-4 py-3 md:px-6 md:py-4`,
		secondary: "border-2 border-stone-300 rounded-full font-semibold tracking-wide uppercase text-stone-800 hover:bg-stone-500 focus:bg-stone-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:focus:ring-stone-300 disabled:text-stone-100 transition-colors duration-300 cursor-pointer px-4 py-2.5 md:px-6 md:py-3.5",
	};

	// "Order pizzas" primary button in "/cart" -> "Cart"
	if (to) {
		return <Link to={to} className={`${styles[type]} inline-block`}>{ children }</Link>;
	}
	
	// "Start ordering" primary button in "/" -> "Home" -> "CreateUser"
	// "Add to cart" small button in "/menu" -> "Menu" -> "MenuItem"
	// "+" and "-" round button in "/menu" -> "Menu" -> "MenuItem"
	// "Delete" small button in "/cart" -> "Cart" -> "CartItem"
	// "Clear cart" secondary button in "/cart" -> "Cart"
	// "Order now" primary button in "/order/new" -> "CreateOrder"
	return (
		<button
		className={styles[type]}
		disabled={disabled}
		onClick={handleClick}
		>
			{ children }
		</button>
	);
}