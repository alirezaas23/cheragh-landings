import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import StepsDesignA from "../../steps/DesignA";
import GuideContent from "./GuideContent";
import GuidePopUp from "./GuidePopUp";

const DesignA = ({ baseUrl, loading, type, kind, broker, currentStep, totalSteps }) => {
	const [tapPane, setTapPane] = useState("desktop");
	const [state, setState] = useState("closed");

	const [playMobileVideo, setPlayMobileVideo] = useState("closed");
	const [playDesktopVideo, setPlayDesktopVideo] = useState("closed");

	const closeTutorial = () => {
		setState("closing");
		setPlayDesktopVideo("closed");
		setPlayMobileVideo("closed");
		setTapPane("desktop");
		setTimeout(() => setState("closed"), 500);
	};
	const isVisible = state !== "closed";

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
							<StepsDesignA
								currentStep={currentStep}
								totalSteps={totalSteps}
							/>
						</div>

						<GuideContent
							baseUrl={baseUrl}
							setState={setState}
							setPlayDesktopVideo={setPlayDesktopVideo}
							type={type}
							kind={kind}
							broker={broker}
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
								tapPane={tapPane}
								setTapPane={setTapPane}
								kind={kind}
								broker={broker}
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

export default DesignA;
