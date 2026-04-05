import { useLoaderData } from "react-router";

export const Stats = () => {
	const user = useLoaderData();

	return (
		<div>
			<h2>Статистика</h2>
			<p>User: {user.name}</p>
			<p>Email: {user.email}</p>
			<p>Phone: {user.phone}</p>
			<p>
				Address: {user.address.street}, {user.address.suite},{" "}
				{user.address.city}
			</p>
		</div>
	);
};
