import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StepsDesignC from "../../steps/DesignC";

const DesignC = ({ statuses, baseUrl, type, kind, currentStep, totalSteps, hasBackButton }) => {
	const [brokerStatus, setBrokerStatus] = useState(kind);

	const navigate = useNavigate();

	const handleReturn = () => {
		navigate(`/${baseUrl}/setup/${type}`, { replace: true });
	};

	const handleContinue = (value) => {
		setBrokerStatus(value);
		navigate(`/${baseUrl}/setup/${type}/kind/${value}/broker`, { replace: true });
	};

	return (
		<div className="main-container">
			<div className="main-content">
				<div className="content-header">
					<StepsDesignC
						currentStep={currentStep}
						totalSteps={totalSteps}
						handleReturn={hasBackButton && handleReturn}
					/>
				</div>
				<div className="content-body">
					<div className="setup-content-c">
						<div className="setup-content-header">
							<h3>اکانت بروکر فعال دارید؟</h3>
							<span className="description text-center fs-15">اگر اکانت بروکری دارید، گزینه بله و در غیر این صورت خیر را انتخاب کنید.</span>
						</div>
						<div className="setup-content-body">
							<div className="row column-row w-100">
								{statuses.map((item, index) => (
									<div
										key={index}
										className="col w-100">
										<label
											onClick={() => handleContinue(item.value)}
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
											<img
												src="/content/images/icons/Arrow.svg"
												alt="Arrow"
												style={{ width: "40px", height: "40px" }}
											/>
										</label>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DesignC;
