import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const LiteForexCode = ({ brokerItem }) => {
	const [tapPane, setTapPane] = useState("desktop");

	return (
		<>
			<div>
				<h4 className="fw-bold"> آموزش وارد کردن کد ریفرال در بروکر {brokerItem.name} </h4>
			</div>
			<div className="mt-3">
				<p>
					کد ریفرال ما <strong> {brokerItem.referralCode} </strong>و شماره کمپین <strong> {brokerItem.cabinCode} </strong>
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
								<h6>در منوی سمت راست صفحه روی گزینه "پروفایل" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/1.jpg"
									alt="LiteForex"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>در منوی بالای صفحه روی گزینه "تایید مشخصات" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/2.jpg"
									alt="LiteForex"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>در قسمت "تغییر گروه ارجاع" روی دکمه "ویرایش" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/3.jpg"
									alt="LiteForex"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<h6>در قسمت "شماره مشارکتی" کد 709928851 و در قسمت "شماره کمپین" کد 249751 را وارد کنید و سپس روی دکمه "ارسال" کلیک نمایید</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/4.webp"
									alt="LiteForex"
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
								<h6>در منوی سمت راست صفحه روی گزینه "پروفایل" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/1-mobile.jpg"
									alt="LiteForex"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>در صفحه باز شده روی گزینه "تایید مشخصات" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/2-mobile.jpg"
									alt="LiteForex"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>در قسمت "تغییر گروه ارجاع" روی دکمه "ویرایش" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/3-mobile.jpg"
									alt="LiteForex"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<h6>در قسمت "شماره مشارکتی" کد 709928851 و در قسمت "شماره کمپین" کد 249751 را وارد کنید و سپس روی دکمه "ارسال" کلیک نمایید</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/liteforex/code/4-mobile.webp"
									alt="LiteForex"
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

export default LiteForexCode;
