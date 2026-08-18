import { useNavigate } from "react-router-dom";
import CapitalXtendGuide from "../../guides/CapitalXtendGuide";
import ErranteGuide from "../../guides/ErranteGuide";
// import Greenup24Guide from "../../guides/Greenup24Guide";
import IFCMarketsGuide from "../../guides/IFCMarketsGuide";
import MonetaMarketsGuide from "../../guides/MonetaMarketsGuide";
import BrokerCode from "../../guides/BrokerCode";
import BrokerRegister from "../../guides/BrokerRegister";

const GuideContent = ({ baseUrl, setState, setPlayDesktopVideo, type, kind, broker }) => {
	const navigate = useNavigate();

	const openTutorial = () => {
		setState("active");
		setPlayDesktopVideo("active");
	};

	const handleReplaceBroker = () => {
		navigate(`/${baseUrl}/setup/forex/kind/register/broker/greenup24/guide`, { replace: true });
	};

	const handleReturn = () => {
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}`, { replace: true });
	};

	const handleContinue = () => {
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}/edit`, { replace: true });
	};

	return (
		<div className="content-body">
			<div className="card">
				{broker.value === "capitalxtend" || broker.value === "errante" || (broker.value === "moneta markets" && kind === "code") || broker.value === "ifc markets" ? (
					<></>
				) : (
					<div className="card-header text-center">
						<div className="step-number disable-select">
							مرحله ۴ از <span>۵</span>
						</div>
						{kind === "register" ? (
							<>
								<h3>{type === "crypto" ? "ثبت‌نام در بروکر یا صرافی انتخابی شما" : "ثبت‌نام در بروکر انتخابی شما"}</h3>
								<span className="description text-center">شما میتوانید با استفاده از آموزش زیر، در {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} مورد نظر خود ثبت‌نام کنید.</span>
							</>
						) : (
							<>
								{(kind === "code" && broker.value === "wm markets") || broker.value === "orbex" ? (
									<h3>
										<span>بروکر {broker.name}</span>
									</h3>
								) : (
									<h3>
										{broker.cabinCode != null ? (
											<span>
												کد ریفرال <strong> {broker.referralCode} </strong>و شماره کمپین {broker.cabinCode} را در
												<strong> بروکر {broker.name} </strong> وارد کنید.
											</span>
										) : kind === "code" && broker.name === "GreenUp24" ? (
											<span>جهت تغییر کد ریفرال به پشتیبانی GreenUp24 تیکت ارسال کنید.</span>
										) : (
											<span>
												کد ریفرال {broker.referralCode} را در بروکر {broker.name} وارد کنید
											</span>
										)}
									</h3>
								)}

								{(() => {
									if (broker.value === "wm markets" || broker.value === "orbex") {
										return (
											<span className="description">
												در بروکر {broker.name} امکان تغییر کد معرف وجود ندارد؛ پس اگر قبلاً ثبت‌نام کرده‌اید، نمی‌توانید زیرمجموعه ما شوید. برای ثبت‌نام در بروکر جایگزین، روی
												لینک زیر کلیک کنید.
											</span>
										);
									} else {
										return (
											<span className="description text-center">
												{kind === "code" && broker.name === "GreenUp24" ? "متن زیر" : "کد ریفرال"} را از این صفحه کپی کرده و سپس در بروکر خود وارد کنید.
											</span>
										)
									}
								})()}
							</>
						)}
						{(() => {
							if ((kind === "code" && broker.value === "wm markets") || broker.value === "orbex") {
								return (
									<button
										onClick={handleReplaceBroker}
										type="button"
										className={`button ${kind === "code" ? "button-yellow" : "button-white"} w-100 mt-10 div-icon`}>
										<img
											src="/content/images/icons/arrow-circle.svg"
											alt="question"
										/>
										<span>ثبت نام در بروکر جایگزین</span>
									</button>
								);
							} else if (broker.value === "capitalxtend" || broker.value === "errante" || broker.value === "ifc markets") {
								return <></>;
							} else {
								return (
									<button
										type="button"
										className={`button ${kind === "code" ? "button-yellow" : "button-white"} w-100 mt-10 div-icon disable-select`}
										onClick={openTutorial}>
										<img
											src="/content/images/icons/question-notification-circle-black_1.svg"
											alt="question"
										/>
										<span>{kind == "code" ? "آموزش ثبت کد ریفرال" : "آموزش  ثبت‌نام"}</span>
									</button>
								);
							}
						})()}
					</div>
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
					// 			hasBackButton={true}
					// 		/>
					// 	);
					// }
					else if (kind === "code" && broker.value === "capitalxtend") {
						return (
							<CapitalXtendGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={true}
							/>
						);
					} else if (kind === "code" && broker.value === "errante") {
						return (
							<ErranteGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={true}
							/>
						);
					} else if (kind === "code" && broker.value === "moneta markets") {
						return (
							<MonetaMarketsGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={true}
							/>
						);
					} else if (kind === "code" && broker.value === "ifc markets") {
						return (
							<IFCMarketsGuide
								kind={kind}
								handleContinue={handleContinue}
								handleReturn={handleReturn}
								hasBackButton={true}
							/>
						);
					} else {
						return (
							<div className="card-body items-center w-100 highlights">
								{kind === "register" ? <BrokerRegister brokerItem={broker} /> : <BrokerCode brokerItem={broker} />}

								<div className="row w-100">
									<div className="col">
										<button
											style={{ textWrap: "nowrap" }}
											onClick={handleContinue}
											className="button button-black button-p-30 w-100 disable-select">
											{kind === "code" ? "کد وارد کردم" : "ثبت‌نام کردم"}
										</button>
									</div>
									<div className="col">
										<button
											onClick={handleReturn}
											className="button button-secondary w-100 disable-select">
											بازگشت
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
