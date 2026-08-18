import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";

const FinancialLayout = () => {
	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("bg-white");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("bg-white");
		};
	}, []);

	return (
		<>
			<Toaster
				position="top-right"
				toastOptions={{ duration: 4000 }}
			/>

			<Outlet />
		</>
	);
};

export default FinancialLayout;
