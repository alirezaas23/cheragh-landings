import BrokersJsonData from "../../../../../../data/brokers.json";

const BrokersPopUp = ({ state, closeTutorial, type, brokers, handleContinue, selectedBroker }) => {
	return (
		<div className={`broker-tutorial ${state}`}>
			<div className="tutorial-header">
				<div className="tutorial-title w-100 d-flex justify-center">
					<h4>لیست همه بروکرها</h4>
				</div>
				<img
					onClick={closeTutorial}
					className="cursor-pointer close-btn disable-select"
					src="/content/images/icons/close.svg"
					alt="close"
				/>
			</div>
			<div className="tutorial-body">
				{type === "forex" && (
					<>
						<div className="more-brokers-list">
							<div className="brokers-list-description">
								بروکــرهایی که خدمات <strong>لایو ترید، کانال سیگنال و اکسپرت</strong> را دارند
							</div>
							{brokers.length &&
								brokers.map((item, index) => {
									const splitAbilities = (item.abilities ?? item.Abilities ?? "").split(",");
									if (splitAbilities.includes("1") && splitAbilities.includes("4") && splitAbilities.includes("2")) {
										const localItem = BrokersJsonData.find((br) => br.value === item.commonName);
										if (localItem) {
											return (
												<div
													onClick={() => handleContinue(item.commonName)}
													key={index}
													className={`broker ${selectedBroker != null && selectedBroker.commonName === item.commonName ? "active" : ""} disable-select`}>
													<div className="broker-detail">
														<img
															src={`/content/images/brokers/${localItem.imageName}`}
															alt=""
														/>
														<span>{item.name}</span>
													</div>
													<img
														src="/content/images/icons/Arrow.svg"
														alt="Arrow"
													/>
												</div>
											);
										}
									}
								})}
						</div>
						<div className="more-brokers-list">
							<div className="brokers-list-description">
								بروکــرهایی که فقط خدمات <strong>کانال سیگنال و اکسپرت</strong> را دارند
							</div>
							{brokers.map((item, index) => {
								const splitAbilities = (item.abilities ?? item.Abilities ?? "").split(",");
								if (!splitAbilities.includes("1") && splitAbilities.includes("4") && splitAbilities.includes("2")) {
									const localItem = BrokersJsonData.find((br) => br.value === item.commonName);
									if (localItem) {
										return (
											<div
												onClick={() => handleContinue(item.commonName)}
												key={index}
												className={`broker ${selectedBroker != null && selectedBroker.commonName === item.commonName ? "active" : ""} disable-select`}>
												<div className="broker-detail">
													<img
														src={`/content/images/brokers/${localItem.imageName}`}
														alt=""
													/>
													<span>{item.name}</span>
												</div>
												<img
													src="/content/images/icons/Arrow.svg"
													alt="Arrow"
												/>
											</div>
										);
									}
								}
							})}
						</div>
						<div className="more-brokers-list">
							<div className="brokers-list-description">
								بروکــرهایی که فقط خدمات <strong>اکسپرت</strong> را دارند
							</div>
							{brokers.map((item, index) => {
								const splitAbilities = (item.abilities ?? item.Abilities ?? "").split(",");
								if (!splitAbilities.includes("1") && !splitAbilities.includes("4") && splitAbilities.includes("2")) {
									const localItem = BrokersJsonData.find((br) => br.value === item.commonName);
									if (localItem) {
										return (
											<div
												onClick={() => handleContinue(item.commonName)}
												key={index}
												className={`broker ${selectedBroker != null && selectedBroker.commonName === item.commonName ? "active" : ""} disable-select`}>
												<div className="broker-detail">
													<img
														src={`/content/images/brokers/${localItem.imageName}`}
														alt=""
													/>
													<span>{item.name}</span>
												</div>
												<img
													src="/content/images/icons/Arrow.svg"
													alt="Arrow"
												/>
											</div>
										);
									}
								}
							})}
						</div>
					</>
				)}
				<div className="tutorial-footer">
					<button
						onClick={closeTutorial}
						type="button"
						className="button button-black w-100">
						متوجه شدم
					</button>
				</div>
			</div>
		</div>
	);
};

export default BrokersPopUp;
