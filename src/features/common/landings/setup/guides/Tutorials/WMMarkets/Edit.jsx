import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const WMMarketsEdit = ({ brokerItem }) => {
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
								<p>در صفحه داشبورد روی قسمت مشخص شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/wmmarkets/edit/wmmarkets-1.gif"
									alt="WMMarkets"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>از منوی باز شده، ایمیل خود را کپی کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/wmmarkets/edit/wmmarkets-2.gif"
									alt="WMMarkets"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>ایمیل خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.png"
									alt="WMMarkets"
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
								<p>در صفحه داشبورد روی قسمت مشخص شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/wmmarkets/edit/wmmarkets-1-mobile.gif"
									alt="WMMarkets"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>از منوی باز شده، ایمیل خود را کپی کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/wmmarkets/edit/wmmarkets-2-mobile.gif"
									alt="WMMarkets"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>ایمیل خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.png"
									alt="WMMarkets"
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

export default WMMarketsEdit;
