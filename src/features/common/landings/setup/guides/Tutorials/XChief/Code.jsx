import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const XChiefCode = ({ brokerItem }) => {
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
						<div className="text-center">
							<span className="alert alert-blue-light no-outline">روش اول</span>
						</div>
						<div className="activation-tutorial-div mt-4">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<p>در صفحه داشبورد، از منوی همکاری روی گزینه "کد رفرال من" کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/1.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در این قسمت عبارت "cheragh" را در قسمت مشخص شده وارد کنید و سپس روی دکمه ثبت درخواست کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/2.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
						</div>
						<div className="text-center mt-15">
							<span className="alert alert-blue-light no-outline">روش دوم</span>
						</div>
						<div className="activation-tutorial-div">
							<div className="activation-tutorial-steps">
								<span>۱</span>
								<p>در صفحه داشبورد، روی منوی پشتیبانی کاربر کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/2-1.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در این قسمت روی گزینه ایجاد تیکت کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/2-2.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>در این صفحه به دپارتمان سوالات فنی یک تیکت با نوع Question و متن زیر ارسال کنید: "درخواست تغییر کد رفرال داشتم و میخواهم زیر مجموعه cheragh باشم"</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/2-3.jpg"
									alt="XChief"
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
								<p>در صفحه داشبورد روی قسمت تغییر زبان کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/1-mobile.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>زبان سایت را به انگلیسی تغییر دهید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/2-mobile.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>روی دکمه پشتیبانی کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/3-mobile.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>روی قسمت Create a Ticket کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/4-mobile.jpg"
									alt="XChief"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<p>در این صفحه به دپارتمان Technical questions یک تیکت با نوع Question و متن زیر ارسال کنید: "درخواست تغییر کد رفرال داشتم و میخواهم زیر مجموعه cheragh باشم"</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/xchief/code/5-mobile.jpg"
									alt="XChief"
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

export default XChiefCode;
