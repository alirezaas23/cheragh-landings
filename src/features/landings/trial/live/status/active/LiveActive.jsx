import { useState, useEffect, useRef } from "react";
import { trialService } from "../../../../../../services/trialService";
import { Helmet } from "react-helmet-async";
import LiveDeactive from "../deactive/LiveDeactive";
import Portal from "../../../../../../components/common/Portal";

const LiveActive = ({ token }) => {
	// const [loading, setLoading] = useState(false);
	const [errorMessage, setErrorMessage] = useState(null);
	const [step, setStep] = useState(1);
	const [isFullScreen, setIsFullScreen] = useState(false);
	const [showActiveBtn, setShowActiveBtn] = useState(true);

	const requestDoneRef = useRef(false);
	const intervalRef = useRef(null);

	const startZoomMeeting = async () => {
		try {
			const response = await trialService.getLive(token);
			const data = response.data?.data || response.data?.Data;

			setStep(2);

			let elapsed = 0;
			const intervalTime = 1000;
			const maxWaitTime = 30000;

			intervalRef.current = setInterval(() => {
				elapsed += intervalTime;

				if (window.ZoomMtg) {
					clearInterval(intervalRef.current);

					const ZoomMtg = window.ZoomMtg;

					ZoomMtg.setZoomJSLib("https://source.zoom.us/6.2.0/lib", "/av");
					ZoomMtg.preLoadWasm();
					ZoomMtg.prepareWebSDK();

					ZoomMtg.init({
						leaveUrl: "https://cheragh.com",
						patchJsMedia: true,
						success: () => {
							ZoomMtg.join(data);
						},
						error: () => {},
					});
				}

				if (elapsed >= maxWaitTime) {
					clearInterval(intervalRef.current);

					const sendTrialLog = async () => {
						var data = {
							token: token,
							type: "zoom",
						};
						await trialService.addLog(data);
					};

					sendTrialLog();

					setShowActiveBtn(false);
					setErrorMessage("اتصال به لایو برقرار نشد. لطفاً اینترنت خود را بررسی کرده و صفحه را مجددا بارگذاری کنید.");
					setStep(3);
				}
			}, intervalTime);
		} catch (error) {
			if (error?.response?.data?.message) {
				setErrorMessage(error.response.data.message);
				setStep(3);
			}
		}
	};

	const handleFullScreen = () => {
		if (isFullScreen) {
			if (document.exitFullscreen) {
				document.exitFullscreen();
			} else if (document.mozCancelFullScreen) {
				document.mozCancelFullScreen();
			} else if (document.webkitExitFullscreen) {
				document.webkitExitFullscreen();
			} else if (document.msExitFullscreen) {
				document.msExitFullscreen();
			}

			setIsFullScreen(false);
		} else {
			const elem = document.documentElement;
			if (elem.requestFullscreen) {
				elem.requestFullscreen();
			} else if (elem.mozRequestFullScreen) {
				elem.mozRequestFullScreen();
			} else if (elem.webkitRequestFullscreen) {
				elem.webkitRequestFullscreen();
			} else if (elem.msRequestFullscreen) {
				elem.msRequestFullscreen();
			}

			setIsFullScreen(true);
		}
	};

	useEffect(() => {
		if (requestDoneRef.current) return;

		startZoomMeeting();
		requestDoneRef.current = true;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		return () => {
			clearInterval(intervalRef.current);

			if (window.ZoomMtg) {
				try {
					window.ZoomMtg.leaveMeeting({});
					window.ZoomMtg.destroy?.();
					// eslint-disable-next-line no-empty
				} catch {}
			}
		};
	}, []);

	if (step === 1) {
		return <></>;
	} else if (step === 2) {
		return (
			<>
				<Helmet>
					<link
						rel="stylesheet"
						href="/content/css/zoom.css"
					/>
					<script src="https://source.zoom.us/6.2.0/lib/vendor/react.min.js"></script>
					<script src="https://source.zoom.us/6.2.0/lib/vendor/react-dom.min.js"></script>
					<script src="https://source.zoom.us/6.2.0/lib/vendor/redux.min.js"></script>
					<script src="https://source.zoom.us/6.2.0/lib/vendor/redux-thunk.min.js"></script>
					<script src="https://source.zoom.us/6.2.0/lib/vendor/lodash.min.js"></script>
					<script src="https://source.zoom.us/6.2.0/zoom-meeting-6.2.0.min.js"></script>
				</Helmet>

				<Portal>
					<button
						onClick={handleFullScreen}
						type="button"
						className="tw-fixed tw-top-4 tw-left-4 tw-font-semibold tw-p-3 tw-rounded tw-z-[1000]">
						<img
							alt={isFullScreen ? "Exit Full Screen" : "Full Screen"}
							src={`/content/images/icons/${isFullScreen ? "exit-full-screen.png" : "fullscreen.png"}`}
						/>
					</button>
				</Portal>
				<div id="zmmtg-root"></div>
			</>
		);
	} else {
		return (
			<LiveDeactive
				errorMessage={errorMessage}
				showActiveBtn={showActiveBtn}
			/>
		);
	}
};

export default LiveActive;
