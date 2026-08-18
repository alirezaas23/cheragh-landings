import { Outlet } from "react-router-dom";
// import { useLocation } from "react-router-dom";
import { useEffect } from "react";
// import TagManager from "react-gtm-module";
import Cookies from "js-cookie";
import { useSearchParams } from "react-router-dom";

const MainLayout = () => {
	// const location = useLocation();

	const [searchParams] = useSearchParams();
	const ref = searchParams.get("ref");
	const cookieRef = Cookies.get("ref");

	useEffect(() => {
		if (!cookieRef && ref) {
			Cookies.set("ref", ref, { expires: 30 });
		}
	}, [cookieRef, ref]);

	// useEffect(() => {
	// 	if (import.meta.env.PROD) {
	// 		TagManager.dataLayer({
	// 			dataLayer: {
	// 				event: "page_view",
	// 				page_path: location.pathname + location.search,
	// 				page_title: document.title,
	// 			},
	// 		});
	// 	}
	// }, [location]);

	return <Outlet />;
};

export default MainLayout;
