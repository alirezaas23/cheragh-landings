import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import StepsDesignC from "../../steps/DesignC";
import EditContent from "./EditContent";
import EditPopUp from "./EditPopUp";

const DesignC = ({ baseUrl, type, kind, broker, loading, currentStep, totalSteps }) => {
	const [tapPane, setTapPane] = useState("desktop");
	const [state, setState] = useState("closed");
	const [playMobileVideo, setPlayMobileVideo] = useState("closed");
	const [playDesktopVideo, setPlayDesktopVideo] = useState("closed");

	const navigate = useNavigate();

	const closeTutorial = () => {
		setState("closing");
		setPlayDesktopVideo("closed");
		setPlayMobileVideo("closed");
		setTapPane("desktop");
		setTimeout(() => setState("closed"), 500);
	};
	const isVisible = state !== "closed";

	const handleReturn = () => {
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}/guide`, { replace: true });
	};

	return (
		<div className="main-container">
			<div className="main-content">
				{loading ? (
					<div className="content-body">
						<div className="card">
							<Skeleton
								width="100%"
								height={500}
								borderRadius={24}
								style={{ lineHeight: "2" }}
							/>
						</div>
					</div>
				) : (
					<>
						<div className="content-header">
							<StepsDesignC
								currentStep={currentStep}
								totalSteps={totalSteps}
								handleReturn={handleReturn}
							/>
						</div>

						<EditContent
							baseUrl={baseUrl}
							type={type}
							kind={kind}
							broker={broker}
							setState={setState}
							setPlayDesktopVideo={setPlayDesktopVideo}
						/>

						{isVisible && (
							<div
								className={`overlay ${state === "active" ? "active" : ""}`}
								onClick={closeTutorial}
							/>
						)}

						<EditPopUp
							broker={broker}
							state={state}
							playDesktopVideo={playDesktopVideo}
							setPlayDesktopVideo={setPlayDesktopVideo}
							tapPane={tapPane}
							setTapPane={setTapPane}
							playMobileVideo={playMobileVideo}
							setPlayMobileVideo={setPlayMobileVideo}
							closeTutorial={closeTutorial}
							type={type}
						/>
					</>
				)}
			</div>
		</div>
	);
};

export default DesignC;
