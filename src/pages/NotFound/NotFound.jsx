import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";

export function NotFound() {
	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		setTimeout(() => {
			navigate("/", {
				state: location.pathname,
			});
		}, 1000);
	}, []);

	return <h1>NotFound</h1>;
}
