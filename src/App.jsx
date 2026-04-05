import { NavLink, Outlet } from "react-router";
import "./App.css";

function App() {
	return (
		<>
			<nav>
				<NavLink to="/">Главная</NavLink>
				{" | "}
				<NavLink to="/login">Войти</NavLink>
				{" | "}
				<NavLink to="/dashboard">Дашборд</NavLink>
			</nav>
			<Outlet />
		</>
	);
}

export default App;
