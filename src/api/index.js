const credentials = {
	email: "admin@admin.ru",
	password: "12345",
};

export const handleLogin = async ({ email, password }) => {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	if (email === credentials.email && password === credentials.password) {
		localStorage.setItem("isAuthenticated", true);
		localStorage.setItem(
			"userData",
			JSON.stringify({
				email: "admin@admin.ru",
				name: "Admin",
			}),
		);
		return {
			ok: true,
			status: 200,
			json: async () => ({ message: "Auth success" }),
		};
	}

	return {
		ok: false,
		status: 401,
		json: async () => ({ error: "Auth failed" }),
	};
};

export const fetchProfile = async () => {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	const isAuthenticated = localStorage.getItem("isAuthenticated");

	if (isAuthenticated === "true") {
		const data = localStorage.getItem("userData");

		return {
			ok: true,
			status: 200,
			json: async () => ({
				message: "Profile fetching success",
				data: JSON.parse(data),
			}),
		};
	}

	return {
		ok: false,
		status: 401,
		json: async () => ({ error: "Profile fetching failed" }),
	};
};

export const handleNameChange = async ({ name }) => {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	const isAuthenticated = localStorage.getItem("isAuthenticated");

	if (isAuthenticated === "true") {
		const userDataString = localStorage.getItem("userData");
		const userData = JSON.parse(userDataString);

		const updatedUserData = JSON.stringify({ ...userData, name });

		localStorage.setItem("userData", updatedUserData);

		return {
			ok: true,
			status: 200,
			json: async () => ({ message: "Name change success" }),
		};
	}

	return {
		ok: false,
		status: 401,
		json: async () => ({ error: "Name change failed" }),
	};
};
