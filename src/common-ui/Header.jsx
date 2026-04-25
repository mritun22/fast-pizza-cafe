import { Link } from "react-router";

import SearchOrder from "../features/order/SearchOrder.jsx";
import Username from "../features/user/Username.jsx";
//


export default function Header() {
	return (
		<header
			className="flex items-center justify-between space-y-2 px-4 py-4 border-b-2 border-stone-400 bg-yellow-400 uppercase sm:px-8"
		>
			<Link to="/" className="font-semibold tracking-[3px] [text-emphasis:'\25E6'] text-center text-xl md:text-2xl">
				<h1>Fast Pizza Cafe</h1>
			</Link>
			<div className="flex items-center justify-between gap-x-2">
				<SearchOrder />
				<Username />
			</div>
		</header>
	);
}