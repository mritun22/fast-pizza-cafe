import { useNavigation } from "react-router";

import Loading from "./Loading.jsx";
import Header from "./Header.jsx";
import Main from "./Main.jsx";
import Footer from "./Footer.jsx";
//


export default function AppLayout() {
	const navigation = useNavigation();
	const isLoading = (navigation.state === "loading");

	return (
		<div className="min-w-90 h-dvh grid grid-rows-[auto_1fr_auto]">
			{ isLoading && <Loading /> }
			<Header />

			{/* Wrapping `Main` in a `div` so that the auto-horizontal margins are ONLY APPLIED after its width becomes >= 360px. Otherwise, if `Main` is kept as a grid item, the auto-horizontal margins will be applied as soon as there's any free space in x-direction */}
			<div id="main-content" className="overflow-auto">
				<Main />
			</div>

			<Footer />
		</div>
	);
}