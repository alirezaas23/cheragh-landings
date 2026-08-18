import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const AmarketsCode = ({ brokerItem }) => {
	const [tapPane, setTapPane] = useState("desktop");

	return (
		<>
			<div>
				<h4 className="fw-bold"> آموزش وارد کردن کد ریفرال در بروکر {brokerItem.name} </h4>
			</div>
			<div className="mt-3">
				<p>
					کد <strong> {brokerItem.referralCode} </strong>
					را در بروکر خود وارد کنید.
				</p>
			</div>
			<div className="alert alert-gray div-icon mt-3">
				<img
					src="/content/images/icons/dot.svg"
					alt="dot"
				/>
				<span> نحوه وارد کردن کد ریفرال در بروکر خود : </span>
			</div>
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
				<div className="custom-tab-content">
					<div
						className={`tab-pane ${tapPane === "desktop" && "active"}`}
						id="desktop">
						<div className="activation-tutorial-div mt-3">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<h6>در قسمت بالای صفحه سمت چپ روی آیکن کاربر کلیک کنید</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/amarkets/code/1.jpg"
									alt="Amarkets"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>از منوی باز شده روی گزینه "کد معرف" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/amarkets/code/2.jpg"
									alt="Amarkets"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>در کادر مشخص شده کد ریفرال CHERAGH را وارد کنید و سپس روی دکمه "ارسال درخواست" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/amarkets/code/3.jpg"
									alt="Amarkets"
									className="width-100"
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
								<h6>در قسمت بالای صفحه سمت چپ روی آیکن کاربر کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/amarkets/code/1-mobile.jpg"
									alt="Amarkets"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>از منوی باز شده روی گزینه "کد معرف" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/amarkets/code/2-mobile.jpg"
									alt="Amarkets"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>در کادر مشخص شده کد ریفرال CHERAGH را وارد کنید و سپس روی دکمه "ارسال درخواست" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/amarkets/code/3-mobile.jpg"
									alt="Amarkets"
									className="width-50"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default AmarketsCode;
