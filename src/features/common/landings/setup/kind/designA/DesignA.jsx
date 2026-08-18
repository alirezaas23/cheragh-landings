import { useNavigate } from "react-router-dom";
import { useState } from "react";
import StepsDesignA from "../../steps/DesignA";

const DesignA = ({ statuses, baseUrl, type, kind, currentStep, totalSteps, hasBackButton }) => {
	const [brokerStatus, setBrokerStatus] = useState(kind);

	const navigate = useNavigate();

	const handleReturn = () => {
		navigate(`/${baseUrl}/setup/${type}`, { replace: true });
	};

	const handleContinue = () => {
		navigate(`/${baseUrl}/setup/${type}/kind/${brokerStatus}/broker`, { replace: true });
	};

	return (
		<div className="main-container">
			<div className="main-content">
				<div className="content-header">
					<StepsDesignA
						currentStep={currentStep}
						totalSteps={totalSteps}
					/>
				</div>
				<div className="content-body">
					<div className="card">
						<div className="card-header">
							<div className="step-number disable-select">
								مرحله {currentStep} از <span>{totalSteps}</span>
							</div>
							<h3>اکانت بروکر فعال دارید؟</h3>
							<span className="description text-center">
								اگر اکانت بروکری دارید، گزینه بله و در غیر این صورت <br /> خیر را انتخاب کنید.
							</span>
						</div>
						<div className="card-body items-center w-100 highlights">
							<div className="row column-row w-100">
								{statuses.map((item, index) => (
									<div
										key={index}
										className="col w-100">
										<label
											onClick={() => setBrokerStatus(item.value)}
											className={`broker-status w-100 disable-select ${brokerStatus == item.value ? "active" : ""}`}>
											<div className="div-icon">
												<div className={`activation-img mt-3`}>
													<img
														src={`/content/images/icons/${item.value == "code" ? "user-profile-add-square.svg" : "user-profile-remove-square.svg"}`}
														alt="user"
													/>
												</div>
												<div className="setup-option-title h-20">{item.text}</div>
											</div>
											<div>
												<input
													type="radio"
													name="option"
													checked={brokerStatus === item.value}
													onChange={() => setBrokerStatus(item.value)}
												/>
												<span className="radio-btn"></span>
											</div>
										</label>
									</div>
								))}
							</div>
							<div className="row w-100">
								<div className="col">
									<button
										title={brokerStatus == null ? "لطفا وضعیت بروکر خود را انتخاب کنید." : ""}
										disabled={brokerStatus == null && "disabled"}
										onClick={handleContinue}
										className="button button-black w-100 disable-select">
										ادامه
									</button>
								</div>
								{hasBackButton ? (
									<div className="col">
										<button
											onClick={handleReturn}
											className="button button-secondary w-100 disable-select">
											بازگشت
										</button>
									</div>
								) : (
									<></>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DesignA;
