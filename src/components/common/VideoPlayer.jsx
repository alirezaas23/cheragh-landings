import { useRef, useState, useEffect, useMemo } from "react";

const VideoPlayer = ({ videoAddress, state = null, className, mainClassName }) => {
	const videoRef = useRef(null);
	const progressRef = useRef(null);
	const [isPlaying, setIsPlaying] = useState(false);
	const [progress, setProgress] = useState(0);

	const randomVersion = useMemo(() => {
		return Math.floor(1000 + Math.random() * 9000);
	}, []);

	// const formatTime = (timeInSeconds) => {
	// 	const minutes = Math.floor(timeInSeconds / 60);
	// 	const seconds = Math.floor(timeInSeconds % 60);

	// 	return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
	// };

	const togglePlay = () => {
		const video = videoRef.current;
		if (!video) return;

		if (isPlaying) {
			video.pause();
		} else {
			video.play();
		}

		setIsPlaying(!isPlaying);
	};

	const handleTimeUpdate = () => {
		const video = videoRef.current;
		if (!video) return;

		const current = video.currentTime;
		const duration = video.duration;

		setProgress((current / duration) * 100);
	};

	const handleProgressClick = (e) => {
		const video = videoRef.current;
		if (!video) return;

		const rect = progressRef.current.getBoundingClientRect();
		const clickX = e.clientX - rect.left;
		const newTime = (clickX / rect.width) * video.duration;
		video.currentTime = newTime;
	};

	const handleEnded = () => {
		const video = videoRef.current;
		if (video) {
			setIsPlaying(false);
			setProgress(0);

			video.play();
			setIsPlaying(true);
		}
	};

	const handleFullScreen = () => {
		const video = videoRef.current;

		if (video.requestFullscreen) {
			video.requestFullscreen();
		} else if (video.webkitEnterFullscreen) {
			video.webkitEnterFullscreen();
		}
	};

	useEffect(() => {
		const video = videoRef.current;

		if (!video) return;
		video.addEventListener("timeupdate", handleTimeUpdate);
		video.addEventListener("ended", handleEnded);
		return () => {
			video.removeEventListener("timeupdate", handleTimeUpdate);
			video.removeEventListener("ended", handleEnded);
		};
	}, []);

	useEffect(() => {
		const video = videoRef.current;

		if (state && state === "active") {
			setIsPlaying(true);
			video.play();
		} else if ((state && state === "closing") || state === "closed") {
			setIsPlaying(false);
			video.pause();
		}
	}, [state]);

	return (
		<div className={`tutorial-video ${mainClassName ? mainClassName : ""}`}>
			<video
				className={className}
				playsInline
				webkit-playsinline="true"
				controls={false}
				ref={videoRef}
				src={`/content/videos/brokers/${videoAddress}?v=${randomVersion}`}></video>

			<div className="controls">
				<div className="control-buttons">
					<div>
						<button
							className="fullscreen-btn"
							onClick={handleFullScreen}
							id="fullscreenBtn">
							<img
								className="disable-select"
								src="/content/images/icons/item-zoom-loap.svg"
								alt="fullscreen"
							/>
						</button>
						{/* <span
							className="time"
							id="timeDisplay">
							{time}
						</span> */}
					</div>
					<button
						className="play-btn"
						onClick={togglePlay}
						id="playBtn">
						<img
							className="disable-select"
							src={`/content/images/icons/${isPlaying ? "pause.svg" : "Tow-Color.svg"}`}
							alt="play"
						/>
					</button>
				</div>
				<div
					className="progress-container cursor-pointer"
					ref={progressRef}
					onClick={handleProgressClick}>
					<div
						className="progress-bar"
						style={{ width: `${progress}%` }}></div>
				</div>
			</div>
		</div>
	);
};

export default VideoPlayer;
