import { useState } from "react";

const BrokersRegisterTutorial = ({ brokerItem }) => {
	const [tapPane, setTapPane] = useState("aparat");

	return (
		<>
			<div className="custom-tab mt-3">
				<div className="custom-tab-header">
					<button
						type="button"
						className={`tab-btn ${tapPane === "aparat" && "active"}`}
						data-tab="aparat"
						onClick={() => setTapPane("aparat")}>
						<span className="text-gray">ویدئو آپارات</span>
					</button>
					<button
						type="button"
						className={`tab-btn ${tapPane === "youtube" && "active"}`}
						data-tab="youtube"
						onClick={() => setTapPane("youtube")}>
						<span className="text-gray">ویدئو یوتوب</span>
					</button>
				</div>
				<div className="text-center mt-10">
					<span className="alert alert-blue-light">چجوری ثبت‌نام کنم؟</span>
				</div>
				<div className="mt-10">
					<h3>ثبت‌نام در {brokerItem.type === "broker" ? "بروکر" : "بروکر یا صرافی"} خیلی سادس 😉</h3>
					<span className="description text-center">تو این ویدئو ها دقیق نشون دادیم چطوری باید ثبت‌نام کنی</span>
				</div>
				<div className="custom-tab-content">
					<div
						className={`tab-pane ${tapPane === "aparat" && "active"}`}
						id="aparat">
						<div style={{ position: "relative", width: "100%", paddingBottom: "56.25%", height: 0, overflow: "hidden", borderRadius: "12px" }}>
							<iframe
								src={brokerItem.aparatLink}
								title="Aparat video"
								style={{
									position: "absolute",
									top: 0,
									left: 0,
									width: "100%",
									height: "100%",
									border: "none",
								}}
								allowFullScreen></iframe>
						</div>
					</div>
					<div
						className={`tab-pane ${tapPane === "youtube" && "active"}`}
						id="youtube">
						<iframe
							className="w-100"
							height="200"
							src={brokerItem.youtubeLink}
							title="YouTube video player"
							frameBorder="0"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerPolicy="strict-origin-when-cross-origin"
							mozallowfullscreen="true"
							allowFullScreen></iframe>
					</div>
				</div>
			</div>
			{brokerItem.referralCode && (
				<div className="mt-3">
					کد ریفرال سایت چراغ برای بروکر خود : <strong> {brokerItem.referralCode} </strong>
				</div>
			)}
			{/* <div className="w-100">
				<a
					href={brokerItem.registerLink}
					target="_blank"
					className="button button-yellow w-100">
					ثبت نام
				</a>
			</div> */}
		</>
	);
};

export default BrokersRegisterTutorial;
