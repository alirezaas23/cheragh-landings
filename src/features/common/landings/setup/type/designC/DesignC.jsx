import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StepsDesignC from "../../steps/DesignC";

const DesignC = ({ baseUrl, type, setups, currentStep, totalSteps }) => {
	const [setup, setSetup] = useState(type);

	const navigate = useNavigate();

	const handleContinue = (value) => {
		setSetup(value);
		if (value === "crypto") {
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
						<StepsDesignC
							currentStep={currentStep}
							totalSteps={totalSteps}
						/>
					</div>
					<div className="content-body">
						<div className="setup-content-c">
							<div className="setup-content-header">
								<h3>نوع خدمات خودت رو انتخاب کن</h3>
								<span className="description text-center fs-15">با توجه به علاقه‌ت، یک گزینه را انتخاب کن.</span>
							</div>
							<div className="setup-content-body">
								<div className="mh-400 white-vertical-scroll-theme w-100">
									<div className="row column-row">
										{setups.map((item, index) => {
											return (
												<div
													key={index}
													className="col p-relative disable-select w-100">
													<label
														onClick={() => handleContinue(item.value)}
														className={`setup-option setup-option-c ${setup === item.value && "active"} ${item.value === "forex" ? "candle-bg" : "circle-bg"}`}>
														<div className="d-flex justify-between align-center">
															<h3>{item.title}</h3>
															<img
																src="/content/images/icons/Arrow.svg"
																alt="Arrow"
															/>
														</div>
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
							</div>
						</div>
					</div>
				</>
			</div>
		</div>
	);
};

export default DesignC;
