import { useDispatch } from "react-redux";

import { deleteItem, updateItem } from "./cartSlice.js";
import Button from "../../common-ui/Button.jsx";
////


export default function UpdateItemQuantity({ id, quantity }) {
	const dispatch = useDispatch();

	return (
		<div className="flex items-center gap-x-3">
			<Button
				type="round"
				handleClick={ () => {
					if (quantity === 1) {
						dispatch(deleteItem(id));
						return;
					}
					dispatch(updateItem(id, quantity - 1));
				} }
			>
				-
			</Button>

			<div className="text-sm">{ quantity }</div>
			
			<Button
				type="round"
				handleClick={ () => {
					dispatch(updateItem(id, quantity + 1));
				} }
				disabled={ quantity === 10 }
			>
				+
			</Button>
		</div>
	);
}