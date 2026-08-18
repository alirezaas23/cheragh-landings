import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const AronGroupCode = ({ brokerItem }) => {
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
								<p>در بالای صفحه سمت راست روی 3 خط کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/1.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در منوی سمت راست روی گزینه Profile کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/2.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>روی گزینه درخواست تغییر آی بی کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/3.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>نوع درخواست خود را تغییر آی بی انتخاب کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/4.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<p>در قسمت ایمیل آی بی جدید cheragh.trade@gmail.com را وارد کنید و روی دکمه ادامه کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/5.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۶</span>
								<p>پس از انجام مراحل بالا باید منتظر تایید درخواست توسط سایت Arongroups باشید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/6.jpg"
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
								<p>در بالای صفحه سمت راست روی 3 خط کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/1-mobile.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>در منوی سمت راست روی گزینه Profile کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/2-mobile.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>روی گزینه درخواست تغییر آی بی کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/3-mobile.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>نوع درخواست خود را تغییر آی بی انتخاب کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/4-mobile.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<p>در قسمت ایمیل آی بی جدید cheragh.trade@gmail.com را وارد کنید و روی دکمه ادامه کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/5-mobile.jpg"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۶</span>
								<p>پس از انجام مراحل بالا باید منتظر تایید درخواست توسط سایت Arongroups باشید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/arongroups/code/6-mobile.jpg"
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

export default AronGroupCode;
