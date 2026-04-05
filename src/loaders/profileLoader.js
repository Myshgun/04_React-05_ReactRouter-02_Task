import { fetchProfile } from "../api";

export const profileLoader = async () => {
	const res = await fetchProfile();
	if (!res.ok) throw new Response("Failed to load profile", { status: 500 });
	return res.json();
};
