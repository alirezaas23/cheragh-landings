import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const IngotCode = ({ brokerItem }) => {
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
								<h6>بعد از ورود به بروکر از منو روی گزینه "مرکز پشتیبانی" کلیک کنید و سپس دکمه "ایجاد تیکت پشتیبانی" را انتخاب کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/ingot/code/1.jpg"
									alt="Ingot"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>
									موضوع تیکت را "موارد دیگر" انتخاب کنید و در قسمت محتوای پرونده متن "میخواهم زیرمجموعه ایمیل cheragh_trade@gmail.com شوم" را وارد کنید و سپس روی دکمه "ایجاد" کلیک
									کنید.
								</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/ingot/code/2.jpg"
									alt="Ingot"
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
								<h6>بعد از ورود به بروکر روی گزینه پشتیبانی کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/ingot/code/1-mobile.jpg"
									alt="Ingot"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>در صفحه باز شده روی گزینه "ایجاد تیکت پشتیبانی" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/ingot/code/2-mobile.jpg"
									alt="Ingot"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>
									موضوع تیکت را "موارد دیگر" انتخاب کنید و در قسمت محتوای پرونده متن "میخواهم زیرمجموعه ایمیل cheragh_trade@gmail.com شوم" را وارد کنید و سپس روی دکمه "ایجاد" کلیک
									کنید.
								</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/ingot/code/3-mobile.jpg"
									alt="Ingot"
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

export default IngotCode;
