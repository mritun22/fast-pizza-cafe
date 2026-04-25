import { useSelector } from "react-redux";

import { selectUsername } from "../features/user/userSlice.js";
import CreateUser from "../features/user/CreateUser.jsx";
import Button from "./Button.jsx";
//


function Home() {
	const username = useSelector(selectUsername);

	return (
		<section className="my-10 p-4 text-center sm:my-16 sm:p-8">
			<h1 className="mb-4 font-semibold text-xl md:mb-8 md:text-3xl">
				The best pizza.
				<br />
				<span className="text-yellow-500">Straight out of the oven, straight to you.</span>
			</h1>

			{ username === "" && <CreateUser /> }

			{ username !== "" && <Button type="primary" to="/menu">Continue Ordering...</Button> }
		</section>
	);
}

export default Home;