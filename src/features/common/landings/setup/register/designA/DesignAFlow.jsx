import { useState } from "react";
import StepIdentity from "./StepIdentity";
import StepOtc from "./StepOtc";
import { Link } from "react-router-dom";

const DesignAFlow = ({ baseUrl, redirectUrl, platformSource, landingSource, landingTopic, showTabPane = true, isTrial = false }) => {
	const [step, setStep] = useState(1);
	const [email, setEmail] = useState(null);

	return (
		<div className="main-container">
			<div className="main-content">
				<div className="content-body items-center">
					{showTabPane ? (
						<div className="custom-tab">
							<div className="custom-tab-header">
								<button
									type="button"
									className="tab-btn active">
									<span>ثبت‌نام</span>
								</button>
								<Link
									to={`/${baseUrl}/login`}
									type="button"
									className="tab-btn text-black">
									<span style={{ fontSize: "14px" }}>ورود</span>
								</Link>
							</div>
						</div>
					) : (
						<></>
					)}
					<div className="card">
						<div className="card-body items-center highlights">
							<div className="card-title text-center p-0">
								<h2>{step == 1 ? "به چراغ خوش آمدید." : "کد تایید را وارد کنید"}</h2>
								<span className="description text-center">{step == 1 ? "برای ایجاد حساب جدید در چراغ، اطلاعات خود را وارد کنید." : "کد ۵  رقمی ارسال شده را وارد کنید"}</span>
								{step == 2 && (
									<div className="div-icon content-center">
										<span>{email}</span>
										<div
											onClick={() => setStep(1)}
											className="d-flex cursor-pointer">
											<img
												src="/content/images/icons/password-edit-protection.svg"
												alt="edit-pen"
											/>
											<span style={{ color: "#22b8d9" }}>ویرایش</span>
										</div>
									</div>
								)}
							</div>

							<div className="w-100">
								{step === 1 ? (
									<StepIdentity
										setStep={setStep}
										setEmail={setEmail}
										redirectUrl={redirectUrl}
										baseUrl={baseUrl}
										platformSource={platformSource}
										landingSource={landingSource}
										landingTopic={landingTopic}
										isTrial={isTrial}
									/>
								) : (
									<StepOtc
										email={email}
										redirectUrl={redirectUrl}
									/>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DesignAFlow;
