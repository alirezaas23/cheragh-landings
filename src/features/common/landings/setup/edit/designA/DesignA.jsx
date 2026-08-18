import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import StepsDesignA from "../../steps/DesignA";
import EditContent from "./EditContent";
import EditPopUp from "./EditPopUp";

const DesignA = ({ baseUrl, type, kind, broker, loading, currentStep, totalSteps }) => {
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

						{loading ? (
							<></>
						) : (
							<EditPopUp
								state={state}
								broker={broker}
								playDesktopVideo={playDesktopVideo}
								setPlayDesktopVideo={setPlayDesktopVideo}
								playMobileVideo={playMobileVideo}
								setPlayMobileVideo={setPlayMobileVideo}
								tapPane={tapPane}
								setTapPane={setTapPane}
								closeTutorial={closeTutorial}
								type={type}
							/>
						)}
					</>
				)}
			</div>
		</div>
	);
};

export default DesignA;
