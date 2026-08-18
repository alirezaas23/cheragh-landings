import { useEffect, useState, useRef } from "react";
import Cookies from "js-cookie";
import { landingService } from "../../../../services/landingService";
import toast from "react-hot-toast";
import DesignAFlow from "./designA/DesignAFlow";
import DesignBFlow from "./designB/DesignBFlow";
import DesignCFlow from "./designC/DesignCFlow";
import DesignDFlow from "./designD/DesignDFlow";

const IndexFlow = () => {
	const [landingTitle, setLandingTitle] = useState();
	const [loading, setLoading] = useState(true);

	const requestDoneRef = useRef(false);

	useEffect(() => {
		document.getElementsByTagName("body")[0].classList.add("overflow-hidden", "bg-black");
		document.getElementById("root").classList.add("question-root");

		return () => {
			document.getElementsByTagName("body")[0].classList.remove("overflow-hidden", "bg-black");
			document.getElementById("root").classList.remove("question-root");
		};
	}, []);

	useEffect(() => {
		if (requestDoneRef.current) return;

		const handleGetLandingName = async () => {
			try {
				const currentCookie = Cookies.get("landing");

				if (!currentCookie || !currentCookie.startsWith("Test-Technical")) {
					const response = await landingService.getLandingName("Test-Technical");
					const landingName = response.data?.data ?? response.data?.Data;

					setLandingTitle(landingName);

					Cookies.set("landing", `Test-Technical,${landingName}`, { expires: 30 });
				} else {
					const splitLandingName = currentCookie.split(",")[1];
					setLandingTitle(splitLandingName);
				}
			} catch (error) {
				if (error.response.data.message !== "" && error.response.data.message) {
					toast.error(error.response.data.message);
				}
			} finally {
				setLoading(false);
			}
		};

		handleGetLandingName();
		requestDoneRef.current = true;
	}, []);

	return (
		<>
			{(() => {
				if (!loading) {
					switch (landingTitle) {
						case "A":
							return <DesignAFlow />;
						case "B":
							return <DesignBFlow />;
						case "C":
							return <DesignCFlow />;
						case "D":
							return <DesignDFlow />;
					}
				} else {
					return (
						<div className="main-content">
							<div className="content-body items-center">
								<span className="loader"></span>
							</div>
						</div>
					);
				}
			})()}
		</>
	);
};

export default IndexFlow;
