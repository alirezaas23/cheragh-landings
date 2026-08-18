import { useState } from "react";
import { Link } from "react-router-dom";
import StepIdentity from "./StepIdentity";
import StepOtc from "./StepOtc";

const DesignCFlow = ({ baseUrl, redirectUrl, platformSource, landingSource, landingTopic, showTabPane = true, isTrial = false }) => {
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
								<h2>{step == 1 ? "ثبت نام در چراغ" : "کد تایید را وارد کنید"}</h2>
								<span className="description text-center">{step == 1 ? " برای ادامه مراحل لطفا ثبت نام کرده یا وارد حساب خود شوید" : "کد ۵  رقمی ارسال شده را وارد کنید"}</span>
								{step == 2 && (
									<div className="div-icon content-center">
										<span
											dir="ltr"
											className="ellipsis-text"
											title={email}
											style={{ fontSize: "16px" }}>
											{email}
										</span>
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
								{step == 1 ? (
									<StepIdentity
										setEmail={setEmail}
										setStep={setStep}
										redirectUrl={`/expert/setup/forex/kind`}
										baseUrl={`expert`}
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

export default DesignCFlow;
