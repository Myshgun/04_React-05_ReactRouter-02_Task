import { redirect } from "react-router";
import { handleLogin } from "../api";

export const loginAction = async ({ request }) => {
	const formData = await request.formData();
	const email = formData.get("email");
	const password = formData.get("password");

	const res = await handleLogin({ email, password });

	if (!res.ok) throw new Response("Failed to auth", { status: 500 });

	return redirect("/dashboard");
};
