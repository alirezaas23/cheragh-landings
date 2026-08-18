import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const AlpariCode = ({ brokerItem }) => {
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
								<h6>وارد حساب کاربری خود در بروکر آلپاری شوید و از منوی بالای صفحه روی "پروفایل" کلیک کنید و در صفحه جدید روی دکمه "تنظیمات عمومی" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/1.webp"
									alt="آلپاری - مرحله 1 دسکتاپ"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>در صفحه باز شده روی دکمه "برنامه همکاری" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/2.webp"
									alt="آلپاری - مرحله 2 دسکتاپ"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>در صفحه جدید و در قسمت "شناسه شریک" کد "64250" را وارد کنید و سپس روی دکمه "یافتن شریک" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/3.webp"
									alt="آلپاری - مرحله 3 دسکتاپ"
									className="width-100"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<h6>در پنجره باز شده روی دکمه "تایید شریک" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/4.webp"
									alt="آلپاری - مرحله 4 دسکتاپ"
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
								<h6>روی آیکن کاربر در قسمت بالای صفحه کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/1-mobile.webp"
									alt="آلپاری - مرحله 1 موبایل"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<h6>در صفحه جدید روی دکمه "تنظیمات عمومی" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/2-mobile.webp"
									alt="آلپاری - مرحله 2 موبایل"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<h6>در صفحه بعدی گزینه "برنامه همکاری" را انتخاب کنید</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/3-mobile.webp"
									alt="آلپاری - مرحله 3 موبایل"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<h6>در این بخش در قسمت "شناسه شریک" کد 64250 را وارد کنید و سپس روی دکمه "یافتن شریک" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/4-mobile.webp"
									alt="آلپاری - مرحله 4 موبایل"
									className="width-50"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<h6>در پنجره باز شده روی دکمه "تایید شریک" کلیک کنید.</h6>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/alpari/code/5-mobile.webp"
									alt="آلپاری - مرحله 5 موبایل"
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

export default AlpariCode;
