import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StepsDesignA from "../../steps/DesignA";

const DesignA = ({ baseUrl, type, setups, currentStep, totalSteps }) => {
	const [setup, setSetup] = useState(type);

	const navigate = useNavigate();

	const handleSetupChoose = (value) => {
		setSetup(value);
	};

	const handleContinue = () => {
		if (setup === "crypto") {
			navigate(`/${baseUrl}/setup/crypto/kind/register/broker`);
		} else {
			navigate(`/${baseUrl}/setup/forex/kind`);
		}
	};

	return (
		<div className="main-container">
			<div className="main-content">
				<>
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
								<h3>نوع خدمات خودت رو انتخاب کن</h3>
								<span className="description text-center">با توجه به علاقه‌ت، یک گزینه را انتخاب کن.</span>
							</div>
							<div className="card-body items-center highlights">
								<div className="mh-400 white-vertical-scroll-theme w-100">
									<div className="row column-row">
										{setups.map((item, index) => {
											return (
												<div
													key={index}
													className="col p-relative disable-select w-100">
													<label
														onClick={() => handleSetupChoose(item.value, item.abilityType)}
														className={`setup-option ${setup === item.value ? "active" : ""}`}>
														<h3>{item.title}</h3>
														<input
															type="radio"
															name="option"
															checked={setup === item.value && "checked"}
															onChange={() => handleSetupChoose(item.value, item.abilityType)}
														/>
														<span className="radio-btn"></span>
														<div
															className="setup-option-title"
															title={item.text}>
															<span className="alert alert-blue-light">{item.description}</span>
															<span>{item.text}</span>
														</div>
													</label>
												</div>
											);
										})}
									</div>
								</div>
								<div className="row w-100">
									<div className="col">
										<button
											title={setup == null ? "لطفا یک ستاپ را انتخاب کنید." : ""}
											disabled={setup == null && "disabled"}
											onClick={handleContinue}
											className="button button-black w-100 disable-select">
											ادامه
										</button>
									</div>
								</div>
							</div>
						</div>
					</div>
				</>
			</div>
		</div>
	);
};

export default DesignA;
