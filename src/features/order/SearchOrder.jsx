import { useState } from "react";
import { useNavigate } from "react-router";
//


export default function SearchOrder() {
	const [query, setQuery] = useState("");
	const navigate = useNavigate();

	function handleSubmit(e) {
		e.preventDefault();
		navigate(`/order/${query}`);
		setQuery("");
	}

	return (
		<form onSubmit={handleSubmit}>
			<input
				className="w-40 px-4 py-2 rounded-full text-sm placeholder:text-stone-400 bg-yellow-200 focus:bg-yellow-100 focus:outline-none focus:ring-2 focus:ring-yellow-600/50 sm:w-64 sm:focus:w-76 sm:text-base transition-all duration-300"
				type="text"
				placeholder="Search order #"
				value={query}
				onChange={ (e) => setQuery(e.target.value) }
			/>
		</form>
	);
}