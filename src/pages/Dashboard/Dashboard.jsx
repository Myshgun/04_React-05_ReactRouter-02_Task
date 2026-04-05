import { Navigate, NavLink, Outlet } from "react-router";

const useAuth = () => {
	const isAuth = localStorage.getItem("isAuthenticated");
	return { isAuth };
};

export const Dashboard = () => {
	const { isAuth } = useAuth();

	if (!isAuth) {
		return <Navigate to="/login" replace />;
	}

	return (
		<div>
			<h1>Дашборд</h1>
			<nav>
				<NavLink to="profile">Профиль</NavLink>
				{" | "}
				<NavLink to="stats">Статистика</NavLink>
				{" | "}
				<NavLink to="settings">Настройки</NavLink>
			</nav>
			<Outlet />
		</div>
	);
};
