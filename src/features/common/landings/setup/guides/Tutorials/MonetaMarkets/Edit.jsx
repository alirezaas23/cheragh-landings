import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const MonetaMarketsEdit = ({ brokerItem }) => {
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
					<div className="text-center">
						<span className="alert alert-blue-light no-outline">کد کابین من کجاست؟</span>
					</div>
					<h3>پیدا کردن {brokerItem.brokerCodeTitle} خیلی آسونه 💪</h3>
					<span className="description text-center">با دنبال کردن مراحل زیر به راحتی میتونید {brokerItem.brokerCodeTitle} خودتونو پیدا کنید</span>
				</div>
				<div className="custom-tab-content">
					<div
						className={`tab-pane ${tapPane === "desktop" && "active"}`}
						id="desktop">
						<div className="activation-tutorial-div mt-3">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<p>پس از ورود به حساب کاربری خود در بروکر روی آیکن مشخص شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/monetamarkets/edit/desktop-1.webp"
									alt="monetamarkets - مرحله 1 دسکتاپ"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>از قسمت مشخص شده روی دکمه کپی کلیک کنید تا کد UID کپی شود.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/monetamarkets/edit/desktop-2.webp"
									alt="monetamarkets - مرحله 2 دسکتاپ"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>{brokerItem.brokerCodeTitle} خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.gif"
									alt="monetamarkets - مرحله 4 دسکتاپ"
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
								<p>پس از ورود به حساب کاربری خود در بروکر روی آیکن مشخص شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/monetamarkets/edit/mobile-1.webp"
									alt="monetamarkets - مرحله 1 موبایل"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>از قسمت مشخص شده روی دکمه کپی کلیک کنید تا کد UID کپی شود.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/monetamarkets/edit/mobile-2.webp"
									alt="monetamarkets - مرحله 2 موبایل"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>{brokerItem.brokerCodeTitle} خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.gif"
									alt="monetamarkets - مرحله 3 موبایل"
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

export default MonetaMarketsEdit;
