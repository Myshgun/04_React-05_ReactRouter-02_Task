import { Form, useActionData, useNavigation } from "react-router";

export const Settings = () => {
	const actionData = useActionData();
	const navigation = useNavigation();
	const isSubmitting = navigation.state === "submitting";

	return (
		<div>
			<h2>Настройки</h2>

			{actionData?.error && (
				<div style={{ color: "red", marginBottom: "10px" }}>
					{actionData.error}
				</div>
			)}

			<Form method="post">
				<label htmlFor="name">Имя (изменить) </label>
				<input type="text" name="name" id="name" />{" "}
				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? "Изменение..." : "Изменить"}
				</button>
			</Form>
		</div>
	);
};
