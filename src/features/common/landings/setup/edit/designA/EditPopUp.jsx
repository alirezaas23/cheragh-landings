import { tutorialMap } from "../../guides/Tutorials";
import VideoPlayer from "../../../../../../components/common/VideoPlayer";

const EditPopUp = ({ state, broker, playDesktopVideo, setPlayDesktopVideo, playMobileVideo, setPlayMobileVideo, tapPane, setTapPane, closeTutorial, type }) => {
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
						src={`/content/images/brokers/${broker.imageName}`}
						alt={broker.name}
					/>
					<div>
						<h4>{broker.name}</h4>
						<span className="description text-black">آموزش برداشتن {broker.brokerCodeTitle}</span>
					</div>
				</div>
				<img
					onClick={closeTutorial}
					className="cursor-pointer close-btn"
					src="/content/images/icons/close.svg"
					alt="close"
				/>
			</div>
			<div className="tutorial-body">
				<div>
					{(() => {
						if (broker.desktopEditTutorialName) {
							return (
								<div className="custom-tab">
									<div className="custom-tab-header">
										<button
											type="button"
											className={`tab-btn ${tapPane === "desktop" && "active"}`}
											data-tab="desktop"
											onClick={handlePlayDesktopVideo}>
											<span className="text-gray">آموزش دسکتاپ</span>
										</button>
										<button
											type="button"
											className={`tab-btn ${tapPane === "mobile" && "active"}`}
											data-tab="mobile"
											onClick={handlePlayMobileVideo}>
											<span className="text-gray">آموزش موبایل</span>
										</button>
									</div>
									<div className="tutorial-description">
										<div className="text-center">
											<span className="alert alert-blue-light no-outline">کد کابین من کجاست؟</span>
										</div>
										<h3>پیدا کردن {broker.brokerCodeTitle} خیلی آسونه 💪</h3>
										<span className="description text-center">با دنبال کردن مراحل زیر به راحتی میتونید {broker.brokerCodeTitle} خودتونو پیدا کنید</span>
									</div>
									<div className="custom-tab-content">
										<div
											className={`tab-pane ${tapPane === "desktop" && "active"}`}
											id="desktop">
											<div className="activation-tutorial-div mt-3">
												{broker.desktopEditTutorialName && (
													<VideoPlayer
														className="video-desktop"
														videoAddress={`brokers-edit/${broker.desktopEditTutorialName}`}
														state={playDesktopVideo}
													/>
												)}
											</div>
										</div>
										<div
											className={`tab-pane ${tapPane === "mobile" && "active"}`}
											id="mobile">
											<div className="activation-tutorial-div mt-3">
												{broker.mobileEditTutorialName && (
													<VideoPlayer
														className="video-desktop"
														videoAddress={`brokers-edit/${broker.mobileEditTutorialName}`}
														state={playMobileVideo}
													/>
												)}
											</div>
										</div>
									</div>
								</div>
							);
						} else {
							return (
								<>
									{(() => {
										const TutorialComponent = tutorialMap[broker.value.replace(" ", "")]?.["edit"];
										if (TutorialComponent) {
											return TutorialComponent ? <TutorialComponent brokerItem={broker} /> : null;
										}
									})()}
								</>
							);
						}
					})()}

					<div className="tutorial-footer">
						<button
							onClick={closeTutorial}
							type="button"
							className="button button-black w-100">
							متوجه شدم
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default EditPopUp;
