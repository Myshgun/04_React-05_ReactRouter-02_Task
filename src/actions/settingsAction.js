import { redirect } from "react-router";
import { handleNameChange } from "../api";

export const settingsAction = async ({ request }) => {
	const formData = await request.formData();
	const name = formData.get("name");

	const res = await handleNameChange({ name });

	if (!res.ok) throw new Response("Failed to auth", { status: 500 });

	return redirect("/dashboard/profile");
};
