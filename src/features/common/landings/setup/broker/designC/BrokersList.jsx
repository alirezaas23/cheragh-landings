import BrokersJsonData from "../../../../../../data/brokers.json";

const brokersList = ({ showFull, setState, brokers, handleContinue, selectedBroker, type, kind }) => {
	const openBrokersList = () => {
		setState("active");
	};

	return (
		<div className="setup-content-body">
			{showFull ? (
				<div className={`brokers-list ${showFull ? "height-limit white-vertical-scroll-theme" : ""}`}>
					{(() => {
						const filtered = brokers.filter((br) => {
							const abilities = (br.abilities ?? br.Abilities ?? "").split(",");
							return abilities.includes("2");
						});

						return filtered.map((item, index) => {
							var localBroker = BrokersJsonData.find((br) => br.value === item.commonName);
							if (localBroker) {
								return (
									<div
										onClick={() => handleContinue(item.commonName)}
										key={index}
										className={`broker ${selectedBroker && selectedBroker.commonName === item.commonName ? "active" : ""} disable-select ${type === "forex" && kind === "register" ? "broker-wide" : ""}`}>
										<div className="broker-title">
											<div className="broker-image">
												<img
													src={`/content/images/brokers/${localBroker.imageName}`}
													alt="Broker Name"
													width={24}
													height={24}
												/>
											</div>
											<p>
												{item.type === 2 ? "صرافی" : "بروکر"} {item.name}
											</p>
										</div>
										<img
											className="arrow"
											src="/content/images/icons/Arrow-gray.svg"
											alt="Arrow"
										/>
									</div>
								);
							}
						});
					})()}
				</div>
			) : (
				<div className="brokers-list">
					{(() => {
						const filtered = brokers.filter((br) => {
							const abilities = (br.abilities ?? br.Abilities ?? "").split(",");

							if (type === "forex") {
								return abilities.includes("1") && abilities.includes("2") && abilities.includes("4");
							} else if (type === "crypto") {
								return abilities.includes("3") && abilities.includes("5");
							}

							return false;
						});

						if (selectedBroker) {
							const exists = filtered.some((item) => item.commonName === selectedBroker);

							if (!exists) {
								const findSelectedBroker = brokers.find((item) => item.commonName === selectedBroker);
								if (findSelectedBroker) {
									filtered.push(findSelectedBroker);
								}
							}
						}

						return filtered.map((item, index) => {
							var localBroker = BrokersJsonData.find((br) => br.value === item.commonName);
							if (localBroker) {
								return (
									<div
										onClick={() => handleContinue(item.commonName)}
										key={index}
										className={`broker ${selectedBroker === item.commonName ? "active" : ""} disable-select ${type === "forex" && kind === "register" ? "broker-wide" : ""}`}>
										<div className="broker-title">
											<div className="broker-image">
												<img
													src={`/content/images/brokers/${localBroker.imageName}`}
													alt="Broker Name"
													width={24}
													height={24}
												/>
											</div>
											<p>
												{item.type === 2 ? "صرافی" : "بروکر"} {item.name}
											</p>
										</div>
										<img
											className="arrow"
											src="/content/images/icons/Arrow-gray.svg"
											alt="Arrow"
										/>
									</div>
								);
							}
						});
					})()}
				</div>
			)}

			{showFull !== null && !showFull ? (
				<>
					{(() => {
						const threshold = type === "forex" ? 2 : 1;

						const hasLowAbilities = brokers.some((br) => {
							const abilitiesLength = (br.abilities ?? br.Abilities ?? "").split(",").length;
							return abilitiesLength <= threshold;
						});

						if (hasLowAbilities) {
							return (
								<div
									className="more-brokers-button"
									onClick={openBrokersList}>
									<img
										src="/content/images/icons/r-icon.svg"
										alt="Plus icon"
									/>
									<p>مشاهده بروکرهای بیشتر</p>
								</div>
							);
						}
					})()}
				</>
			) : (
				<></>
			)}
		</div>
	);
};

export default brokersList;
