import { createBrowserRouter } from "react-router";
import App from "./App";
import {
	Dashboard,
	Login,
	Profile,
	NotFound,
	Settings,
	Stats,
	Home,
} from "./pages";
import { profileLoader, statsLoader } from "./loaders";
import { loginAction, settingsAction } from "./actions";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		errorElement: <NotFound />,
		children: [
			{
				element: <Home />,
				index: true,
			},
			{
				path: "login",
				element: <Login />,
				action: loginAction,
			},
			{
				path: "dashboard",
				element: <Dashboard />,
				children: [
					{
						path: "profile",
						element: <Profile />,
						loader: profileLoader,
					},
					{
						path: "settings",
						element: <Settings />,
						action: settingsAction,
					},
					{
						path: "stats",
						element: <Stats />,
						loader: statsLoader,
					},
				],
			},
		],
	},
]);
