import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const HycmCode = ({ brokerItem }) => {
	const [tapPane, setTapPane] = useState("desktop");

	return (
		<>
			<div className="custom-tab">
				<div className="custom-tab-header">
					<button
						type="button"
						className={`tab-btn ${tapPane === "desktop" && "active"}`}
						data-tab="desktop"
						onClick={() => setTapPane("desktop")}>
						<span className="text-gray">نسخه دسکتاپ</span>
					</button>
					<button
						type="button"
						className={`tab-btn ${tapPane === "mobile" && "active"}`}
						data-tab="mobile"
						onClick={() => setTapPane("mobile")}>
						<span className="text-gray">نسخه موبایل</span>
					</button>
				</div>
				<div className="tutorial-description">
					<div>
						<h4 className="fw-bold"> آموزش وارد کردن کد ریفرال در بروکر {brokerItem.name} </h4>
					</div>
					<div className="text-center">
						<span className="alert alert-blue-light no-outline">چجوری کد رفرال وارد کنم؟</span>
					</div>
					<div className="mt-3 description">
						<p className="tw-text-center">
							کد <strong> {brokerItem.referralCode} </strong>
							را در بروکر خود وارد کنید.
						</p>
					</div>
				</div>
				<div className="custom-tab-content">
					<div
						className={`tab-pane ${tapPane === "desktop" && "active"}`}
						id="desktop">
						<div className="activation-tutorial-div mt-3">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<p>بعد از ورود به بروکر روی گزینه پشتیبانی کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/hycm/code/1.jpg"
									alt="HYCM"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در صفحه باز شده روی گزینه "Send us a message" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/hycm/code/2.jpg"
									alt="HYCM"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>در کادر مشخص شده متن "میخواهم زیرمجموعه کد 116307 شوم" را وارد کنید و سپس روی دکمه مشخص شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/hycm/code/3.jpg"
									alt="HYCM"
									className="img-mobile"
								/>
							</div>
						</div>
					</div>
					<div
						className={`tab-pane ${tapPane === "mobile" && "active"}`}
						id="mobile">
						<div className="activation-tutorial-div mt-3">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<p>بعد از ورود به بروکر روی گزینه پشتیبانی کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/hycm/code/1-mobile.jpg"
									alt="HYCM"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در صفحه باز شده روی گزینه "Send us a message" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/hycm/code/2-mobile.jpg"
									alt="HYCM"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>در کادر مشخص شده متن "میخواهم زیرمجموعه کد 116307 شوم" را وارد کنید و سپس روی دکمه مشخص شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/hycm/code/3-mobile.jpg"
									alt="HYCM"
									className="img-mobile"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default HycmCode;
