import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StepsDesignA from "../../steps/DesignA";
import Skeleton from "react-loading-skeleton";
import BrokersSelectBox from "./BrokersSelectBox";
import BrokersPopUp from "./BrokersPopUp";

const DesignA = ({ baseUrl, loading, brokersList, type, kind, currentStep, totalSteps }) => {
	const [state, setState] = useState("closed");

	const [brokers, setBrokers] = useState([]);
	const [selectedBroker, setSelectedBroker] = useState(null);
	const [isSelectOpen, setIsSelectOpen] = useState(false);

	const { broker } = useParams();

	const navigate = useNavigate();

	useEffect(() => {
		if (brokersList != null) {
			setBrokers(brokersList);

			if (broker != null) {
				const findBroker = brokersList.find((br) => (br.name || br.Name) === broker.replaceAll("-", " ") || (br.commonName || br.CommonName) === broker.replaceAll("-", " "));
				if (findBroker) {
					setSelectedBroker(findBroker);
				}
			}
		}
	}, [brokersList, broker]);

	const closeTutorial = () => {
		setState("closing");
		setTimeout(() => setState("closed"), 500);
	};
	const isVisible = state !== "closed";

	const handleReturn = () => {
		if (type === "forex") {
			navigate(`/${baseUrl}/setup/${type}/kind/${kind}`, { replace: true });
		} else {
			navigate(`/${baseUrl}/setup/${type}`, { replace: true });
		}
	};

	const handleContinue = () => {
		const replacedCommonName = selectedBroker.commonName.replace(" ", "-");
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${replacedCommonName}/guide`, { replace: true });
	};

	const handleSelectedValue = (selectedOptionValue) => {
		setIsSelectOpen(false);

		const findBroker = brokersList.find((br) => br.commonName === selectedOptionValue);
		setSelectedBroker(findBroker);
		if (state === "active") {
			closeTutorial();
		}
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
							<h3>{type === "crypto" ? "بروکر یا صرافی" : "بروکر"} خودت رو انتخاب کن</h3>
							<span className="description text-center">{type === "crypto" ? "از لیست زیر بروکر یا صرافی خود را انتخاب کنید" : "از لیست زیر بروکر خود را انتخاب کنید"}</span>
						</div>
						<div className="card-body items-center highlights">
							<div className="activate-div w-100">
								{loading ? (
									<Skeleton
										height={60}
										borderRadius={14}
									/>
								) : (
									<BrokersSelectBox
										setState={setState}
										isSelectOpen={isSelectOpen}
										setIsSelectOpen={setIsSelectOpen}
										type={type}
										kind={kind}
										selectedBroker={selectedBroker}
										brokersList={brokersList}
										brokers={brokers}
										setBrokers={setBrokers}
										handleSelectedValue={handleSelectedValue}
									/>
								)}
							</div>

							<div className="row w-100">
								<div className="col">
									<button
										title={selectedBroker == null ? `لطفا ${type === "crypto" ? "بروکر یا صرافی" : "بروکر"} خود را انتخاب کنید.` : ""}
										disabled={selectedBroker == null ? "disabled" : ""}
										onClick={handleContinue}
										className="button button-black w-100 disable-select">
										ادامه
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
						</div>
					</div>
				</div>

				{isVisible && (
					<div
						className={`overlay ${state === "active" ? "active" : ""}`}
						onClick={closeTutorial}
					/>
				)}

				{loading ? (
					<></>
				) : (
					<BrokersPopUp
						state={state}
						closeTutorial={closeTutorial}
						type={type}
						brokers={brokers}
						handleSelectedValue={handleSelectedValue}
						selectedBroker={selectedBroker}
					/>
				)}
			</div>
		</div>
	);
};

export default DesignA;
