import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const OpofinanceCode = ({ brokerItem }) => {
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
								<h6>در صفحه داشبورد روی دکمه Create Account کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/desktop-1.jpg"
									alt="Opofinance"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>روی دکمه Create Live Account یکی از حساب های Standard, ECN PRO, ECN, Social Trade کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/desktop-2.jpg"
									alt="Opofinance"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>روی قسمت Opo ib Network کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/desktop-3.jpg"
									alt="Opofinance"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<h6>کد ریفرال 128161 را در قسمت مشخص شده وارد کنید و روی دکمه Create Account کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/desktop-4.jpg"
									alt="Opofinance"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<h6>در پنجره باز شده روی دکمه Confirm کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/desktop-5.jpg"
									alt="Opofinance"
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
								<h6>در صفحه داشبورد اسکرول کرده و به پایین صفحه بروید و سپس روی دکمه Create Account کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/1-mobile.jpg"
									alt="Opofinance"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>روی دکمه Create Live Account یکی از حساب های Standard, ECN PRO, ECN, Social Trade کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/2-mobile.jpg"
									alt="Opofinance"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>روی قسمت Opo ib Network کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/3-mobile.jpg"
									alt="Opofinance"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<h6>کد ریفرال 128161 را در قسمت مشخص شده وارد کنید و روی دکمه Create Account کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/4-mobile.jpg"
									alt="Opofinance"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<h6>در پنجره باز شده روی دکمه Confirm کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/opofinance/code/5-mobile.jpg"
									alt="Opofinance"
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

export default OpofinanceCode;
