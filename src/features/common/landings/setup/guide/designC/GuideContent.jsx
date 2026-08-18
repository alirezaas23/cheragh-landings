import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CapitalXtendGuide from "../../guides/CapitalXtendGuide";
import ErranteGuide from "../../guides/ErranteGuide";
// import Greenup24Guide from "../../guides/Greenup24Guide";
import IFCMarketsGuide from "../../guides/IFCMarketsGuide";
import MonetaMarketsGuide from "../../guides/MonetaMarketsGuide";
import BrokerCode from "../../guides/BrokerCode";
import BrokerRegister from "../../guides/BrokerRegister";
import VideoPlayer from "../../../../../../components/common/VideoPlayer";

const GuideContent = ({ baseUrl, type, kind, broker, setState, setPlayDesktopVideo, handleReturn }) => {
	const [registerTapPane, setRegisterTapPane] = useState("aparat");
	const [playVideo] = useState("active");

	const navigate = useNavigate();

	const openTutorial = () => {
		setState("active");
		setPlayDesktopVideo("active");
	};

	const handleReplaceBroker = () => {
		navigate(`/${baseUrl}/setup/forex/kind/register/broker/greenup24/guide`, { replace: true });
	};

	const handleContinue = () => {
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}/edit`, { replace: true });
	};

	return (
		<div className="content-body">
			{kind === "register" ? (
				<div className="custom-tab">
					<div className="custom-tab-header disable-select">
						<button
							type="button"
							className={`tab-btn ${registerTapPane === "aparat" && "active"}`}
							data-tab="aparat"
							onClick={() => setRegisterTapPane("aparat")}>
							<span className="text-gray">ویدئو آپارات</span>
						</button>
						<button
							type="button"
							className={`tab-btn ${registerTapPane === "youtube" && "active"}`}
							data-tab="youtube"
							onClick={() => setRegisterTapPane("youtube")}>
							<span className="text-gray">ویدئو یوتوب</span>
						</button>
					</div>
				</div>
			) : (
				<>
					{!broker.mobileTutorialName &&
						broker.value !== "capitalxtend" &&
						broker.value !== "errante" &&
						broker.value !== "moneta markets" &&
						broker.value !== "ifc markets" &&
						broker.value !== "orbex" &&
						broker.value !== "wm markets" && (
							<>
								<button
									type="button"
									onClick={openTutorial}
									className="button button-blue text-black w-100 mb-20 disable-select div-icon">
									<img
										src="/content/images/icons/question-notification-circle-black_1.svg"
										alt="question"
									/>
									<span>آموزش ثبت کد ریفرال</span>
								</button>
							</>
						)}
				</>
			)}
			<div className="card">
				{broker.value === "capitalxtend" || broker.value === "errante" || (broker.value === "moneta markets" && kind === "code") || broker.value === "ifc markets" ? (
					<></>
				) : (
					<>
						{kind === "code" ? (
							<>
								{broker.mobileTutorialName ? (
									<div className="card-header text-center p-0">
										<div
											className="alert alert-blue-light black-outline"
											style={{ position: "absolute", zIndex: "100", top: "20px", right: "20px" }}>
											چجوری کد ریفرال وارد کنم؟
										</div>
										<VideoPlayer
											className="video-mobile max-height-none no-radius"
											mainClassName="top-border-radius"
											videoAddress={broker.mobileTutorialName}
											state={playVideo}
										/>
									</div>
								) : (
									<>
										{(() => {
											if ((kind === "code" && broker.value === "wm markets") || broker.value === "orbex") {
												return (
													<div className="card-header text-center">
														<h3>
															<span>بروکر {broker.name}</span>
														</h3>
														<span className="description">
															در بروکر {broker.name} امکان تغییر کد معرف وجود ندارد؛ پس اگر قبلاً ثبت‌نام کرده‌اید، نمی‌توانید زیرمجموعه ما شوید. برای ثبت‌نام در بروکر
															جایگزین، روی لینک زیر کلیک کنید.
														</span>
														<button
															onClick={handleReplaceBroker}
															type="button"
															className={`button ${kind === "code" ? "button-yellow" : "button-white"} w-100 mt-10 div-icon disable-select`}>
															<img
																src="/content/images/icons/arrow-circle.svg"
																alt="question"
															/>
															<span>ثبت نام در بروکر جایگزین</span>
														</button>
													</div>
												);
											} else if (broker.value === "capitalxtend" || broker.value === "errante" || broker.value === "ifc markets") {
												return <></>;
											}
										})()}
									</>
								)}
							</>
						) : (
							<div className="card-header p-0">
								<div
									className="alert alert-blue-light black-outline"
									style={{ position: "absolute", zIndex: "100", top: "20px", right: "20px" }}>
									چجوری ثبت نام کنم؟
								</div>
								<div className="custom-tab">
									<div className="custom-tab-content disable-select">
										<div
											className={`tab-pane ${registerTapPane === "aparat" && "active"}`}
											id="aparat">
											<div
												style={{
													position: "relative",
													width: "100%",
													paddingBottom: "56.25%",
													height: 0,
													overflow: "hidden",
													borderRadius: "24px 24px 0 0",
												}}>
												<iframe
													src={broker.aparatLink}
													title="Aparat video"
													style={{
														position: "absolute",
														top: 0,
														left: 0,
														width: "100%",
														height: "100%",
														border: "none",
													}}
													allowFullScreen></iframe>
											</div>
										</div>
										<div
											className={`tab-pane ${registerTapPane === "youtube" && "active"}`}
											id="youtube">
											<iframe
												className="w-100"
												height="200"
												src={broker.youtubeLink}
												style={{ borderRadius: "24px 24px 0 0", display: "block" }}
												title="YouTube video player"
												frameBorder="0"
												allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
												referrerPolicy="strict-origin-when-cross-origin"
												mozallowfullscreen="true"
												allowFullScreen></iframe>
										</div>
									</div>
								</div>
							</div>
						)}
					</>
				)}
				{(() => {
					if ((kind === "code" && broker.value === "wm markets") || broker.value === "orbex") {
						return (
							<div className="card-body items-center w-100 highlights">
								<div className="row w-100">
									<div className="col">
										<button
											onClick={handleReturn}
											className="button button-secondary w-100 disable-select">
											بازگشت
										</button>
									</div>
								</div>
							</div>
						);
					}
					// else if (kind === "code" && broker.value === "greenup24") {
					// 	return (
					// 		<Greenup24Guide
					// 			kind={kind}
					// 			handleContinue={handleContinue}
					// 			handleReturn={handleReturn}
					// 			hasBackButton={false}
					// 		/>
					// 	);
					// }
					else if (kind === "code" && broker.value === "capitalxtend") {
						return (
							<CapitalXtendGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={false}
							/>
						);
					} else if (kind === "code" && broker.value === "errante") {
						return (
							<ErranteGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={false}
							/>
						);
					} else if (kind === "code" && broker.value === "moneta markets") {
						return (
							<MonetaMarketsGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={false}
							/>
						);
					} else if (kind === "code" && broker.value === "ifc markets") {
						return (
							<IFCMarketsGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={false}
							/>
						);
					} else {
						return (
							<div
								className="card-body items-center w-100 highlights"
								style={{ gap: "20px" }}>
								<div className="text-center">
									{kind === "register" ? (
										<>
											<h4>ثبت‌نام در {type === "forex" ? "بروکر" : "بروکر یا صرافی"} انتخابی شما</h4>
											<span className="description text-center mt-10">
												شما میتوانید با استفاده از آموزش بالا، در {type === "forex" ? "بروکر" : "بروکر یا صرافی"} مورد نظر خود ثبت‌نام کنید.
											</span>
										</>
									) : (
										<>
											{(kind === "code" && broker.value === "wm markets") || broker.value === "orbex" ? (
												<h4>
													<span>بروکر {broker.name}</span>
												</h4>
											) : (
												<h4>
													{broker.cabinCode != null ? (
														<span>
															کد ریفرال <strong> {broker.referralCode} </strong>و شماره کمپین {broker.cabinCode} را در
															<strong> بروکر {broker.name} </strong> وارد کنید.
														</span>
													) : kind === "code" && broker.name === "GreenUp24" ? (
														<span>
															جهت تغییر کد ریفرال به پشتیبانی GreenUp24 تیکت ارسال کنید.
														</span>
													) : (
														<span>
															کد ریفرال {broker.referralCode} را در بروکر {broker.name} وارد کنید
														</span>
													)}
												</h4>
											)}

											{(() => {
												if (broker.value === "wm markets" || broker.value === "orbex") {
													return (
														<span className="description">
															در بروکر {broker.name} امکان تغییر کد معرف وجود ندارد؛ پس اگر قبلاً ثبت‌نام کرده‌اید، نمی‌توانید زیرمجموعه ما شوید. برای ثبت‌نام در بروکر
															جایگزین، روی لینک زیر کلیک کنید.
														</span>
													);
												} else {
													return (
														<span className="description text-center mt-10">
															{kind === "code" && broker.name === "GreenUp24" ? "متن زیر" : "کد ریفرال"} را از این صفحه کپی کرده و سپس در بروکر خود وارد کنید.
														</span>
													);
												}
											})()}
										</>
									)}
								</div>

								{kind === "register" ? <BrokerRegister brokerItem={broker} /> : <BrokerCode brokerItem={broker} />}

								<div className="row w-100">
									<div className="col">
										<button
											onClick={handleContinue}
											className={`button ${kind === "code" ? "button-black" : "button-secondary"} button-p-30 w-100 disable-select`}>
											{kind === "code" ? "کد وارد کردم" : "ثبت‌نام کردم"}
										</button>
									</div>
								</div>

								<div
									onClick={openTutorial}
									className="mt-10 div-icon cursor-pointer text-center"
									title="مشاهده آموزش">
									<img
										src="/content/images/icons/question-notification-circle_1.svg"
										alt="question"
									/>
									<span className="description">{kind === "code" ? "چگونه کد را وارد کنم؟" : "چگونه ثبت‌نام کنم؟"}</span>
								</div>
							</div>
						);
					}
				})()}
			</div>
		</div>
	);
};

export default GuideContent;
