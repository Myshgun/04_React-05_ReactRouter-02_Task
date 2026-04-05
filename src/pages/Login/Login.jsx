import { Form, useActionData, useNavigation } from "react-router";

export const Login = () => {
	const actionData = useActionData();
	const navigation = useNavigation();
	const isSubmitting = navigation.state === "submitting";

	return (
		<div>
			<h2>Страница входа</h2>

			{actionData?.error && (
				<div style={{ color: "red", marginBottom: "10px" }}>
					{actionData.error}
				</div>
			)}

			<Form method="post">
				<label htmlFor="email">Емейл</label>
				<input type="email" name="email" id="email" />
				<label htmlFor="password">Пароль</label>
				<input type="password" name="password" id="password" />
				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? "Вход..." : "Войти"}
				</button>
			</Form>
		</div>
	);
};
