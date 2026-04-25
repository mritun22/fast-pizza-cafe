/* eslint-disable react-refresh/only-export-components */

import { useLoaderData } from "react-router";

import { getMenu } from "../../services/apiRestaurant.js";
import MenuItem from "./MenuItem.jsx";
////


function Menu() {
	const menu = useLoaderData();
	// console.log(menu);
	
	return (
		<ul className="p-4 divide-y-2 divide-stone-300 sm:px-8 sm:py-0">
			{ menu.map((pizza) => <MenuItem key={pizza.id} pizza={pizza} />) }
		</ul>
	);
}

export async function menuLoader() {
	// console.log("menuLoader runs", loaderArg) // LOG
	const menu = await getMenu();
	return menu;
}

export default Menu;
