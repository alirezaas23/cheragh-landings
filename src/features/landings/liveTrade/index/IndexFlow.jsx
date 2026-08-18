import { useState, useEffect, useRef } from "react";
import Cookies from "js-cookie";
import { landingService } from "../../../../services/landingService";
import toast from "react-hot-toast";
import DesignA from "./designA/DesignA";
import DesignB from "./designB/DesignB";

const IndexFlow = () => {
	const [landingTitle, setLandingTitle] = useState();
	const [loading, setLoading] = useState(true);

	const requestDoneRef = useRef(false);

	useEffect(() => {
		if (requestDoneRef.current) return;

		const handleGetLandingName = async () => {
			try {
				const currentCookie = Cookies.get("landing");

				if (!currentCookie || !currentCookie.startsWith("LiveTrade")) {
					const response = await landingService.getLandingName("LiveTrade");
					const landingName = response.data?.data ?? response.data?.Data;

					setLandingTitle(landingName);

					if (landingName === "A") {
						Cookies.set("landing", "LiveTrade,A", { expires: 30 });
					} else if (landingName === "B") {
						Cookies.set("landing", "LiveTrade,B", { expires: 30 });
					}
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

	if (loading) {
		<div className="main-content">
			<div className="content-body items-center">
				<span className="loader border-black"></span>
			</div>
		</div>;
	} else {
		if (landingTitle === "A") {
			return <DesignA />;
		} else if (landingTitle === "B") {
			return <DesignB />;
		}
	}
};

export default IndexFlow;
