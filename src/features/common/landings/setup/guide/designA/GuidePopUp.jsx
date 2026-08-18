import { tutorialMap } from "../../guides/Tutorials/index";
import VideoPlayer from "../../../../../../components/common/VideoPlayer";
import BrokersRegisterTutorial from "../../guides/BrokersRegisterTutorial";

const GuidePopUp = ({ state, tapPane, setTapPane, kind, broker, closeTutorial, playDesktopVideo, setPlayDesktopVideo, playMobileVideo, setPlayMobileVideo }) => {
	const handlePlayMobileVideo = () => {
		setPlayDesktopVideo("closed");
		setTapPane("mobile");
		setPlayMobileVideo("active");
	};

	const handlePlayDesktopVideo = () => {
		setPlayMobileVideo("closed");
		setTapPane("desktop");
		setPlayDesktopVideo("active");
	};

	return (
		<div className={`broker-tutorial ${state}`}>
			<div className="tutorial-header">
				<div className="tutorial-title">
					<img
						className="disable-select"
						src={`/content/images/brokers/${broker.imageName}`}
						alt={broker.name}
					/>
					<div>
						<h4>{broker.name}</h4>
						<span className="description text-black">{kind === "code" ? "آموزش وارد کردن کد ریفرال در بروکر" : `آموزش ثبت‌نام در ${broker.type === "broker" ? "بروکر" : "بروکر یا صرافی"}`}</span>
					</div>
				</div>
				<img
					onClick={closeTutorial}
					className="cursor-pointer close-btn disable-select"
					src="/content/images/icons/close.svg"
					alt="close"
				/>
			</div>
			<div className="tutorial-body">
				{kind == "code" ? (
					<>
						{broker.desktopTutorialName ? (
							<div className="custom-tab">
								<div className="custom-tab-header">
									<button
										type="button"
										className={`tab-btn ${tapPane === "desktop" && "active"} disable-select`}
										data-tab="desktop"
										onClick={handlePlayDesktopVideo}>
										<span className="text-gray">آموزش دسکتاپ</span>
									</button>
									<button
										type="button"
										className={`tab-btn ${tapPane === "mobile" && "active"} disable-select`}
										data-tab="mobile"
										onClick={handlePlayMobileVideo}>
										<span className="text-gray">آموزش موبایل</span>
									</button>
								</div>
								<div className="tutorial-description">
									<div className="text-center">
										<span className="alert alert-blue-light no-outline">چجوری کد رفرال وارد کنم؟</span>
									</div>
									<h3>وارد کردن کد رفرال خیلی سادس 😉</h3>
									<span className="description text-center">تو این GIF کوتاه دقیق نشون دادیم کجا باید کد رو وارد کنی تا حسابت به درستی وصل بشه.</span>
								</div>
								<div className="custom-tab-content">
									<div
										className={`tab-pane ${tapPane === "desktop" && "active"}`}
										id="desktop">
										{broker.desktopTutorialName && (
											<VideoPlayer
												className="video-desktop"
												videoAddress={broker.desktopTutorialName}
												state={playDesktopVideo}
											/>
										)}
									</div>
									<div
										className={`tab-pane ${tapPane === "mobile" && "active"}`}
										id="mobile">
										{broker.mobileTutorialName && (
											<VideoPlayer
												className="video-mobile"
												videoAddress={broker.mobileTutorialName}
												state={playMobileVideo}
											/>
										)}
									</div>
								</div>
							</div>
						) : (
							<>
								{(() => {
									const TutorialComponent = tutorialMap[broker.value.replace(" ", "")]?.["code"];
									if (TutorialComponent) {
										return TutorialComponent ? <TutorialComponent brokerItem={broker} /> : null;
									}
								})()}
							</>
						)}
					</>
				) : (
					<BrokersRegisterTutorial brokerItem={broker} />
				)}

				<div className="tutorial-footer">
					<button
						onClick={closeTutorial}
						type="button"
						className="button button-black w-100 disable-select">
						متوجه شدم
					</button>
				</div>
			</div>
		</div>
	);
};

export default GuidePopUp;
