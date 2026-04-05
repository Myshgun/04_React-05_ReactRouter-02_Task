import { useLoaderData } from "react-router";

export const Profile = () => {
	const { data } = useLoaderData();

	return (
		<div>
			<div>Имя: {data.name}</div>
			<div>Email: {data.email}</div>
		</div>
	);
};
