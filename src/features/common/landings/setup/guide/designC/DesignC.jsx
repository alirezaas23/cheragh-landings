import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StepsDesignC from "../../steps/DesignC";
import Skeleton from "react-loading-skeleton";
import GuideContent from "./GuideContent";
import GuidePopUp from "./GuidePopUp";

const DesignC = ({ baseUrl, loading, type, kind, broker, currentStep, totalSteps }) => {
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
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}`, { replace: true });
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

						<GuideContent
							baseUrl={baseUrl}
							type={type}
							kind={kind}
							broker={broker}
							setState={setState}
							setPlayDesktopVideo={setPlayDesktopVideo}
							handleReturn={handleReturn}
						/>

						{isVisible && (
							<div
								className={`overlay ${state === "active" ? "active" : ""}`}
								onClick={closeTutorial}
							/>
						)}

						{loading ? (
							<></>
						) : (
							<GuidePopUp
								state={state}
								kind={kind}
								broker={broker}
								tapPane={tapPane}
								setTapPane={setTapPane}
								closeTutorial={closeTutorial}
								playDesktopVideo={playDesktopVideo}
								setPlayDesktopVideo={setPlayDesktopVideo}
								playMobileVideo={playMobileVideo}
								setPlayMobileVideo={setPlayMobileVideo}
							/>
						)}
					</>
				)}
			</div>
		</div>
	);
};

export default DesignC;
