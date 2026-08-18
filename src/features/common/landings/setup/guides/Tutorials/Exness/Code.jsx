import { useState } from "react";
import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const ExnessCode = ({ brokerItem }) => {
	const [tapPane, setTapPane] = useState("desktop");
	const [copiedIndex, setCopiedIndex] = useState(null);

	const copyText = (text, index) => {
		navigator.clipboard.writeText(text);
		setCopiedIndex(index);
		setTimeout(() => {
			setCopiedIndex(null);
		}, 1500);
	};

	const items = [
		{ label: "کادر اول", text: null, description: "گزینه Other Reason را انتخاب کنید.", showCopyBtn: false },
		{ label: "کادر دوم", text: "https://one.exnessonelink.com/boarding/sign-up/a/0y03w33t5o", description: "لینک زیر را کپی و Paste کنید:", showCopyBtn: true },
		{ label: "کادر سوم", text: "https://cheragh.com/forex-brokers/exness", description: "لینک زیر را کپی و Paste کنید:", showCopyBtn: true },
		{ label: "کادر چهارم", text: "please change my partner code to 0y03w33t5o", description: "متن زیر را دقیقاً وارد کنید:", showCopyBtn: true },
	];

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
								<p>از قسمت مشخص شده روی دکمه پشتیبانی کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/desktop-1.webp"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>برای ربات عبارت زیر را دقیقاً کپی و ارسال کنید:</p>
							</div>
							<div className="tw-max-w-md tw-mx-auto tw-space-y-3 tw-p-1 tw-text-[13px] tw-w-full">
								<div className="tw-group tw-flex tw-items-center tw-gap-3 tw-bg-white tw-border tw-border-gray-200 hover:tw-border-gray-300 tw-rounded-xl tw-p-3 tw-shadow-sm tw-transition-all">
									{/* متن اصلی - سمت راست در rtl */}
									<div className="tw-flex-1 tw-min-w-0">
										<div
											title="I want to change my parent for referral."
											dir="ltr"
											className="tw-text-gray-900 tw-font-medium tw-truncate tw-leading-5">
											Change Partner
										</div>
									</div>

									{/* دکمه کپی - ثابت در سمت چپ */}
									<button
										onClick={() => copyText("Change Partner", 5)}
										className="tw-flex-shrink-0 tw-bg-gray-100 hover:tw-bg-gray-200 active:tw-bg-gray-300 tw-text-gray-700 tw-px-3.5 tw-py-2 tw-rounded-lg tw-text-xs tw-font-medium tw-transition-colors tw-border tw-border-gray-300/70"
										title="کپی متن">
										{copiedIndex === 5 ? (
											<span className="tw-text-green-600 tw-font-medium tw-text-[10px]">کپی شد</span>
										) : (
											<img
												width={15}
												src="/content/images/icons/copy.svg"
												alt="copy"
											/>
										)}
									</button>
								</div>
							</div>
							<div className="activation-tutorial-steps">
								<p>ربات بلافاصله یک لینک مخصوص تغییر کد ریفرال برای شما ارسال می‌کند. روی لینک ارسال‌شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/desktop-2.webp"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>پس از باز شدن فرم، اطلاعات را به شکل زیر وارد کنید:</p>
							</div>
							<div className="tw-max-w-md tw-mx-auto tw-space-y-3 tw-p-1 tw-text-[13px] tw-w-full">
								{items.map((item, index) => (
									<div
										key={index}
										className="tw-group tw-flex tw-items-center tw-gap-3 tw-bg-white tw-border tw-border-gray-200 hover:tw-border-gray-300 tw-rounded-xl tw-p-3 tw-shadow-sm tw-transition-all">
										{/* متن اصلی - سمت راست در rtl */}
										<div className="tw-flex-1 tw-min-w-0">
											<div className="tw-text-gray-600 tw-text-xs tw-mb-0.5">{item.label}</div>
											<div className="tw-text-gray-600 tw-text-xs tw-mb-0.5">{item.description}</div>
											<div
												title={item.text}
												dir="ltr"
												className="tw-text-gray-900 tw-font-medium tw-truncate tw-leading-5">
												{item.text}
											</div>
										</div>

										{/* دکمه کپی - ثابت در سمت چپ */}
										{item.showCopyBtn ? (
											<button
												onClick={() => copyText(item.text || "", index)}
												className="tw-flex-shrink-0 tw-bg-gray-100 hover:tw-bg-gray-200 active:tw-bg-gray-300 tw-text-gray-700 tw-px-3.5 tw-py-2 tw-rounded-lg tw-text-xs tw-font-medium tw-transition-colors tw-border tw-border-gray-300/70"
												title="کپی متن">
												{copiedIndex === index ? (
													<span className="tw-text-green-600 tw-font-medium tw-text-[10px]">کپی شد</span>
												) : (
													<img
														width={15}
														src="/content/images/icons/copy.svg"
														alt="copy"
													/>
												)}
											</button>
										) : (
											<></>
										)}
									</div>
								))}
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/desktop-3.webp"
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
								<p>وارد حساب کاربری خود در بروکر Exness شوید. در بالای صفحه، سمت چپ روی آیکن سه خط کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/1.webp"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۲</span>
								<p>پس از باز شدن منو ، گزینه live chat ربات پشتیبانی کلیک کنید</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/2.webp"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۳</span>
								<p>برای ربات عبارت زیر را دقیقاً کپی و ارسال کنید:</p>
							</div>
							<div className="tw-max-w-md tw-mx-auto tw-space-y-3 tw-p-1 tw-text-[13px] tw-w-full">
								<div className="tw-group tw-flex tw-items-center tw-gap-3 tw-bg-white tw-border tw-border-gray-200 hover:tw-border-gray-300 tw-rounded-xl tw-p-3 tw-shadow-sm tw-transition-all">
									{/* متن اصلی - سمت راست در rtl */}
									<div className="tw-flex-1 tw-min-w-0">
										<div
											title="I want to change my parent for referral."
											dir="ltr"
											className="tw-text-gray-900 tw-font-medium tw-truncate tw-leading-5">
											Change Partner
										</div>
									</div>

									{/* دکمه کپی - ثابت در سمت چپ */}
									<button
										onClick={() => copyText("Change Partner", 5)}
										className="tw-flex-shrink-0 tw-bg-gray-100 hover:tw-bg-gray-200 active:tw-bg-gray-300 tw-text-gray-700 tw-px-3.5 tw-py-2 tw-rounded-lg tw-text-xs tw-font-medium tw-transition-colors tw-border tw-border-gray-300/70"
										title="کپی متن">
										{copiedIndex === 5 ? (
											<span className="tw-text-green-600 tw-font-medium tw-text-[10px]">کپی شد</span>
										) : (
											<img
												width={15}
												src="/content/images/icons/copy.svg"
												alt="copy"
											/>
										)}
									</button>
								</div>
							</div>
							<div className="activation-tutorial-steps">
								<p>ربات بلافاصله یک لینک مخصوص تغییر کد ریفرال برای شما ارسال می‌کند. روی لینک ارسال‌شده کلیک کنید.</p>
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/3.webp"
									alt="AronGroups"
									className="img-mobile"
								/>
							</div>
							<div className="activation-tutorial-steps">
								<span>۴</span>
								<p>پس از باز شدن فرم، اطلاعات را به شکل زیر وارد کنید:</p>
							</div>
							<div className="tw-max-w-md tw-mx-auto tw-space-y-3 tw-p-1 tw-text-[13px] tw-w-full">
								{items.map((item, index) => (
									<div
										key={index}
										className="tw-group tw-flex tw-items-center tw-gap-3 tw-bg-white tw-border tw-border-gray-200 hover:tw-border-gray-300 tw-rounded-xl tw-p-3 tw-shadow-sm tw-transition-all">
										{/* متن اصلی - سمت راست در rtl */}
										<div className="tw-flex-1 tw-min-w-0">
											<div className="tw-text-gray-600 tw-text-xs tw-mb-0.5">{item.label}</div>
											<div className="tw-text-gray-600 tw-text-xs tw-mb-0.5">{item.description}</div>
											<div
												title={item.text}
												dir="ltr"
												className="tw-text-gray-900 tw-font-medium tw-truncate tw-leading-5">
												{item.text}
											</div>
										</div>

										{/* دکمه کپی - ثابت در سمت چپ */}
										{item.showCopyBtn ? (
											<button
												onClick={() => copyText(item.text || "", index)}
												className="tw-flex-shrink-0 tw-bg-gray-100 hover:tw-bg-gray-200 active:tw-bg-gray-300 tw-text-gray-700 tw-px-3.5 tw-py-2 tw-rounded-lg tw-text-xs tw-font-medium tw-transition-colors tw-border tw-border-gray-300/70"
												title="کپی متن">
												{copiedIndex === index ? (
													<span className="tw-text-green-600 tw-font-medium tw-text-[10px]">کپی شد</span>
												) : (
													<img
														width={15}
														src="/content/images/icons/copy.svg"
														alt="copy"
													/>
												)}
											</button>
										) : (
											<></>
										)}
									</div>
								))}
							</div>
							<div className="activation-tutorial-description">
								<ZoomableImage
									src="/content/tutorial/exness/code/4.webp"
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

export default ExnessCode;
