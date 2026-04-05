# UserDashboard — React Router v7 приложение с аутентификацией

Демонстрационное приложение для знакомства с возможностями React Router v7: защищенные маршруты, вложенные маршруты, загрузчики данных (loaders), действия (actions) и аутентификация с сохранением в localStorage.

## 📖 О проекте

UserDashboard — это учебное приложение, демонстрирующее современные подходы к маршрутизации в React. Проект включает страницу входа, защищенную панель управления с вложенными маршрутами (Profile, Settings, Stats), а также обработку состояний авторизации.

## 🚀 Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/ваш-юзернейм/user-dashboard.git

# Перейти в папку проекта
cd user-dashboard

# Установить зависимости
npm install

# Запустить проект (Vite)
npm run dev
```

## 🧩 Используемые технологии

- **React** — библиотека для построения интерфейсов
- **React Router v7** — маршрутизация и навигация
- **Vite** — сборка и dev-сервер

## 📁 Структура проекта

```
Task_02/
├── public/
├── src/
│   ├── actions/
│   │   ├── index.js
│   │   ├── loginAction.js
│   │   └── settingsAction.js
│   ├── api/
│   │   └── index.js
│   ├── loaders/
│   │   ├── index.js
│   │   ├── profileLoader.js
│   │   └── statsLoader.js
│   ├── pages/
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── index.js
│   │   │   ├── Profile/
│   │   │   │   └── Profile.jsx
│   │   │   ├── Settings/
│   │   │   │   └── Settings.jsx
│   │   │   └── Stats/
│   │   │       └── Stats.jsx
│   │   ├── Home/
│   │   │   └── Home.jsx
│   │   ├── Login/
│   │   │   └── Login.jsx
│   │   ├── NotFound/
│   │   │   └── NotFound.jsx
│   │   └── index.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── router.jsx
├── index.html
├── vite.config.js
└── README.md
```

## 🧭 Маршруты приложения

| Маршрут               | Компонент   | Loader/Action    | Описание                       |
| --------------------- | ----------- | ---------------- | ------------------------------ |
| `/`                   | `Home`      | -                | Главная страница               |
| `/login`              | `Login`     | `loginAction`    | Страница входа                 |
| `/dashboard`          | `Dashboard` | -                | Панель управления (защищенный) |
| `/dashboard/profile`  | `Profile`   | `profileLoader`  | Профиль пользователя           |
| `/dashboard/settings` | `Settings`  | `settingsAction` | Настройки (изменение имени)    |
| `/dashboard/stats`    | `Stats`     | `statsLoader`    | Статистика (данные из API)     |
| `*`                   | `NotFound`  | -                | Страница 404                   |

## ⚙️ Особенности реализации

### 1. Аутентификация с localStorage

```jsx
// loginAction.js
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
```

### 2. Защита маршрутов (PrivateRoute)

```jsx
// Dashboard.jsx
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
```

### 3. Loaders для загрузки данных

```jsx
// statsLoader.js
export async function statsLoader() {
	const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
	if (!res.ok) throw new Response("Failed to load stats", { status: 500 });
	return res.json();
}

// Stats.jsx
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
```

### 4. Actions для форм

```jsx
// settingsAction.js
import { redirect } from "react-router";
import { handleNameChange } from "../api";

export const settingsAction = async ({ request }) => {
	const formData = await request.formData();
	const name = formData.get("name");

	const res = await handleNameChange({ name });

	if (!res.ok) throw new Response("Failed to auth", { status: 500 });

	return redirect("/dashboard/profile");
};
```

### 5. Конфигурация роутера (router.jsx)

```jsx
import { createBrowserRouter } from "react-router";
import App from "./App";
import {
	Dashboard,
	Login,
	Profile,
	NotFound,
	Settings,
	Stats,
	Home,
} from "./pages";
import { profileLoader, statsLoader } from "./loaders";
import { loginAction, settingsAction } from "./actions";

export const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		errorElement: <NotFound />,
		children: [
			{
				element: <Home />,
				index: true,
			},
			{
				path: "login",
				element: <Login />,
				action: loginAction,
			},
			{
				path: "dashboard",
				element: <Dashboard />,
				children: [
					{
						path: "profile",
						element: <Profile />,
						loader: profileLoader,
					},
					{
						path: "settings",
						element: <Settings />,
						action: settingsAction,
					},
					{
						path: "stats",
						element: <Stats />,
						loader: statsLoader,
					},
				],
			},
		],
	},
]);
```

### 6. Навигация между вкладками

```jsx
// Dashboard.jsx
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
```

## 🔐 Поток аутентификации

1. Пользователь заходит на `/dashboard` → проверка `isAuth` в `localStorage`
2. Если не авторизован → редирект на `/login`
3. Вводит email и пароль → вызов `handleLogin` из API
4. При успехе → `localStorage.setItem("isAuthenticated", "true")` → редирект на `/dashboard`
5. При разлогине → очистка `localStorage` → редирект на `/login`

## 🎯 Демонстрируемые концепции React Router v7

✅ **`createBrowserRouter`** — создание роутера
✅ **`RouterProvider`** — провайдер для приложения
✅ **Вложенные маршруты** — через `children`
✅ **`NavLink`** — навигация с активным состоянием
✅ **`Outlet`** — рендер вложенных маршрутов
✅ **`loader`** — предзагрузка данных перед рендером
✅ **`useLoaderData`** — получение данных из loader
✅ **`action`** — обработка форм
✅ **`useNavigate`** — программная навигация
✅ **`Navigate`** — декларативный редирект
✅ **`useLocation`** — получение текущего пути
✅ **`errorElement`** — обработка ошибок маршрутизации

## 💡 Примеры использования

### Защищенный маршрут с проверкой в компоненте

```jsx
export const Dashboard = () => {
	const { isAuth } = useAuth();

	if (!isAuth) {
		return <Navigate to="/login" replace />;
	}

	return (
		<div>
			<Outlet />
		</div>
	);
};
```

### Форма логина с использованием action

```jsx
import { Form, useActionData, useNavigation } from "react-router";

export default function Login() {
	const actionData = useActionData();
	const navigation = useNavigation();
	const isSubmitting = navigation.state === "submitting";

	return (
		<Form method="post">
			<input type="email" name="email" required />
			<input type="password" name="password" required />
			{actionData?.error && <p>{actionData.error}</p>}
			<button disabled={isSubmitting}>
				{isSubmitting ? "Logging in..." : "Login"}
			</button>
		</Form>
	);
}
```

## 📝 Важно

Для корректной работы всех функций требуется **React Router v7**. Убедитесь, что в `package.json` указана подходящая версия:

```json
{
	"dependencies": {
		"react-router": "^7.0.0",
		"react-router-dom": "^7.0.0"
	}
}
```

## 🔄 Состояние аутентификации

- Хранится в `localStorage` с ключом `isAuthenticated`
- Устанавливается через API вызов `handleLogin`
- Очистка: `localStorage.removeItem("isAuthenticated")`

## 📄 Лицензия

MIT License

Copyright (c) 2024 mexanoid11@mail.ru

Данная лицензия разрешает лицам, получившим копию данного программного обеспечения и сопутствующей документации (в дальнейшем именуемыми «Программное Обеспечение»), безвозмездно использовать Программное Обеспечение без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного Обеспечения, а также лицам, которым предоставляется данное Программное Обеспечение, при соблюдении следующих условий:

Указанное выше уведомление об авторском праве и данные условия должны быть включены во все копии или значимые части данного Программного Обеспечения.

ДАННОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ «КАК ЕСТЬ», БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНО ВЫРАЖЕННЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ, ВКЛЮЧАЯ ГАРАНТИИ ТОВАРНОЙ ПРИГОДНОСТИ, СООТВЕТСТВИЯ ПО ЕГО КОНКРЕТНОМУ НАЗНАЧЕНИЮ И ОТСУТСТВИЯ НАРУШЕНИЙ, НО НЕ ОГРАНИЧИВАЯСЬ ИМИ. НИ В КАКОМ СЛУЧАЕ АВТОРЫ ИЛИ ПРАВООБЛАДАТЕЛИ НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ПО КАКИМ-ЛИБО ИСКАМ, ЗА УЩЕРБ ИЛИ ПО ИНЫМ ТРЕБОВАНИЯМ, В ТОМ ЧИСЛЕ, ПРИ ДЕЙСТВИИ КОНТРАКТА, ДЕЛИКТЕ ИЛИ ИНОЙ СИТУАЦИИ, ВОЗНИКШИМ ИЗ-ЗА ИСПОЛЬЗОВАНИЯ ПРОГРАММНОГО ОБЕСПЕЧЕНИЯ ИЛИ ИНЫХ ДЕЙСТВИЙ С ПРОГРАММНЫМ ОБЕСПЕЧЕНИЕМ.
