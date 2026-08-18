import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const CoinexEdit = ({ brokerItem }) => {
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
						<span className="text-gray">آموزش دسکتاپ</span>
					</button>
					<button
						type="button"
						className={`tab-btn ${tapPane === "mobile" && "active"}`}
						data-tab="mobile"
						onClick={() => setTapPane("mobile")}>
						<span className="text-gray">آموزش موبایل</span>
					</button>
				</div>

				<div className="tutorial-description">
					<div className="text-center">
						<span className="alert alert-blue-light no-outline">کد کابین من کجاست؟</span>
					</div>
					<h3>پیدا کردن {brokerItem.brokerCodeTitle} خیلی آسونه 💪</h3>
					<span className="description text-center">با دنبال کردن مراحل زیر به راحتی میتونید {brokerItem.brokerCodeTitle} خودتونو پیدا کنید</span>
				</div>
			</div>
			<div className="custom-tab">
				<div className="custom-tab-content">
					<div
						className={`tab-pane ${tapPane === "desktop" && "active"}`}
						id="desktop">
						<div className="activation-tutorial-div mt-3">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<p>پس از ورود به حساب خود در صرافی از بالای صفحه روی آیکن کاربر کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/coinex/edit/desktop-1.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در منوی باز شده روی گزینه "Account Overview" کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/coinex/edit/desktop-2.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>در صفحه جدید کد UID خود را کپی کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/coinex/edit/desktop-3.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>کد UID خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.gif"
									alt="AronGroups"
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
								<p>پس از ورود به حساب خود در صرافی از بالای صفحه روی آیکن کاربر کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/coinex/edit/mobile-1.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در منوی باز شده روی گزینه "Account Overview" کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/coinex/edit/mobile-2.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>در صفحه جدید کد UID خود را کپی کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/coinex/edit/mobile-3.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>کد UID خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.gif"
									alt="AronGroups"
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

export default CoinexEdit;
