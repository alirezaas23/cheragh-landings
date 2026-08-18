import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const ExnessEdit = ({ brokerItem }) => {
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
								<p>وارد پنل کاربری خود در بروکر شوید و در بالای صفحه سمت راست روی آیکن چند نقطه کلیک کنید</p>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>سپس از منو باز شده گزینه Personal Area را انتخاب کنید</p>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>مطابق تصویر در سمت چپ پنل وارد قسمت My Accounts شوید.</p>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>در قسمت مشخص شده، کد خود را مطابق تصویر کپی کنید.(عدد بدون علامت # کپی شود)</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/edit/desktop-all-steps.webp"
									alt="Exness - مرحله  دسکتاپ"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۵</span>
								<p>{brokerItem.brokerCodeTitle} خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.gif"
									alt="monetamarkets - مرحله 3 دسکتاپ"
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
								<p>وارد حساب کاربری خود در بروکر Exness شوید و در بالای صفحه سمت چپ، روی آیکون سه خط (منو) کلیک کنید تا منوی اصلی باز شود</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/edit/mobile-1.webp"
									alt="Exness - مرحله 1 موبایل"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>از منوی باز شده، گزینه My Accounts را انتخاب کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/edit/mobile-2.webp"
									alt="Exness - مرحله 2 موبایل"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>در قسمت مشخص شده، کد خود را مطابق تصویر کپی کنید. (عدد بدون علامت # کپی شود)</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/edit/mobile-3.webp"
									alt="Exness - مرحله 2 موبایل"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>{brokerItem.brokerCodeTitle} خود را در قسمت "کد بروکر شما" وارد کنید و روی دکمه "ارسال جهت بررسی" کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/common/broker-code.gif"
									alt="Exness - مرحله 4 موبایل"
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

export default ExnessEdit;
