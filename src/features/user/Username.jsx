import { useSelector } from "react-redux";
import { selectUsername } from "./userSlice.js";
//


export default function Username() {
	const username = useSelector(selectUsername);

	if (!username) return null;

	return <p className="font-semibold tracking-wider text-sm hidden md:block">{username}</p>
}