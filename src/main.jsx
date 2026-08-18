import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { store } from "./redux/store.js";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { HelmetProvider } from "react-helmet-async";

const clientId = "381597307017-l8licola0imemnmgmbms2r64mnj1fp59.apps.googleusercontent.com";

createRoot(document.getElementById("root")).render(
	<GoogleOAuthProvider clientId={clientId}>
		<Provider store={store}>
			<HelmetProvider>
				<App />
			</HelmetProvider>
		</Provider>
	</GoogleOAuthProvider>,
);
