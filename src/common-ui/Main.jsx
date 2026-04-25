import { Outlet } from "react-router";
//


export default function Main() {
	return (
		<main className="max-w-3xl mx-auto">
			<Outlet />
		</main>
	);
}