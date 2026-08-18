import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StepsDesignC from "../../steps/DesignC";
import Skeleton from "react-loading-skeleton";
import BrokersList from "./BrokersList";
import BrokersPopUp from "./BrokersPopUp";

const DesignC = ({ baseUrl, loading, brokersList, type, kind, currentStep, totalSteps, showFull }) => {
	const [state, setState] = useState("closed");
	const [brokers, setBrokers] = useState([]);
	const [selectedBroker, setSelectedBroker] = useState(null);

	const { broker } = useParams();

	const navigate = useNavigate();

	useEffect(() => {
		if (brokersList != null) {
			setBrokers(brokersList);

			if (broker != null) {
				const findBroker = brokersList.find((br) => (br.name || br.Name) === broker.replaceAll("-", " ") || (br.commonName || br.CommonName) === broker.replaceAll("-", " "));
				if (findBroker) {
					setSelectedBroker(findBroker.commonName || findBroker.CommonName);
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

	const handleContinue = (brokerCommonName) => {
		if (state === "active") {
			closeTutorial();
		}

		const replacedCommonName = brokerCommonName.replace(" ", "-");
		setSelectedBroker(brokerCommonName);
		navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${replacedCommonName}/guide`, { replace: true });
	};

	return (
		<div className="main-container">
			<div className="main-content">
				<div className="content-header">
					<StepsDesignC
						currentStep={currentStep}
						totalSteps={totalSteps}
						handleReturn={handleReturn}
					/>
				</div>
				<div className="content-body">
					<div className="setup-content-c">
						<div className="setup-content-header">
							<h3>{type === "crypto" ? "بروکر یا صرافی" : "بروکر"} خودت رو انتخاب کن</h3>
							<span className="description text-center fs-15">از لیست زیر {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} خود را انتخاب کنید</span>
						</div>
						{loading ? (
							<>
								<Skeleton
									height={60}
									borderRadius={12}
								/>
								<Skeleton
									height={60}
									borderRadius={12}
								/>
								<Skeleton
									height={60}
									borderRadius={12}
								/>
								<Skeleton
									height={60}
									borderRadius={12}
								/>
								<Skeleton
									height={60}
									borderRadius={12}
								/>
							</>
						) : (
							<BrokersList
								showFull={showFull}
								setState={setState}
								brokers={brokers}
								handleContinue={handleContinue}
								selectedBroker={selectedBroker}
								type={type}
								kind={kind}
							/>
						)}
					</div>
				</div>

				{showFull !== null && !showFull !== "/expert" && (
					<>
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
								handleContinue={handleContinue}
								selectedBroker={selectedBroker}
							/>
						)}
					</>
				)}
			</div>
		</div>
	);
};

export default DesignC;
