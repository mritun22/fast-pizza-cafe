import { useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";

import { updateName } from "./userSlice.js";
import Button from "../../common-ui/Button.jsx";
//


function CreateUser() {
	const [username, setUsername] = useState('');
	const dispatch = useDispatch();
	const navigate = useNavigate();

	function handleSubmit(e) {
		e.preventDefault();
		dispatch(updateName(username));
		navigate("/menu");
	}

	return (
		<form onSubmit={handleSubmit} className="text-base md:text-xl">
			<p className="mb-2 text-stone-600 md:mb-4">👋 Welcome! Please start by telling us your name</p>

			<input
				className="input w-72 mb-6 md:mb-12"
				type="text"
				placeholder="Your full name"
				value={username}
				onChange={(e) => setUsername(e.target.value)}
				minLength="3"
				maxLength="15"
			/>

			{username !== "" && (
				<div>
					<Button type="primary">Start ordering</Button>
				</div>
			)}
		</form>
	);
}

export default CreateUser;
