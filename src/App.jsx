import { createBrowserRouter, RouterProvider } from "react-router";

import AppLayout from "./common-ui/AppLayout.jsx";
import Error from "./common-ui/Error.jsx";
import Home from "./common-ui/Home.jsx";
import Menu, { menuLoader } from "./features/menu/Menu.jsx";
import Cart from "./features/cart/Cart.jsx";
import Order, { orderLoader } from "./features/order/Order.jsx";
import CreateOrder, { createOrderAction } from "./features/order/CreateOrder.jsx";
import { updateOrderPriorityAction } from "./features/order/UpdateOrder.jsx";
//


const routerObj = createBrowserRouter([
	{
		element: <AppLayout />, // Layout Route: Route that just provides layout and have no corresponding URL path
		errorElement: <Error />, // This will catch error caused by routing to unknown URLs
		children: [
			{
				path: "/",
				element: <Home />,
			},
			{
				path: "/menu",
				element: <Menu />,
				loader: menuLoader,
				errorElement: <Error />, // This will catch error when `loader` throws error
			},
			{
				path: "/cart",
				element: <Cart />,
			},
			{
				path: "/order/new",
				element: <CreateOrder />,
				action: createOrderAction,
			},
			{
				path: "/order/:orderID",
				element: <Order />,
				loader: orderLoader,
				action: updateOrderPriorityAction,
				errorElement: <Error />, // This will catch error when `loader` throws error
			},
		],
	},
]);


function App() {
	return <RouterProvider router={routerObj} />;
}

export default App;