import { useState } from "react";

const BrokersSelectBox = ({ setState, isSelectOpen, setIsSelectOpen, type, kind, selectedBroker, brokersList, brokers, setBrokers, handleSelectedValue }) => {
	const [searchValue, setSearchValue] = useState("");

	const openBrokersList = () => {
		setState("active");
		setIsSelectOpen(!isSelectOpen);
	};

	return (
		<>
			<div className="activate-options-div">
				<div className="form-control">
					<label className="description">{type === "crypto" ? "بروکر یا صرافی خود را انتخاب کنید" : "بروکر خود را انتخاب کنید"}</label>

					<div className="form-select-div disable-select">
						<div
							className="form-select"
							onClick={() => setIsSelectOpen(!isSelectOpen)}>
							<img
								src="/content/images/icons/choose-broker.svg"
								alt="choose broker"
							/>
							<img
								src="/content/images/icons/arrow-down-black.svg"
								className="select-arrow arrow-down"
								alt="arrow down"
							/>
							<div className="selected">{selectedBroker == null ? `${type === "crypto" ? "بروکر یا صرافی شما" : "بروکر شما"}` : selectedBroker.name}</div>
						</div>
						<div className={`form-select-options p-20 ${isSelectOpen ? "" : "d-none"}`}>
							<div className="form-select-items">
								<div className={`form-select-search ${type === "crypto" ? "crypto" : "forex"}`}>
									<img
										src="/content/images/icons/search.svg"
										alt="search"
									/>
									<input
										type="text"
										placeholder={`جست و جوی نام ${type === "crypto" ? "بروکر/صرافی" : "بروکر"}`}
										onChange={(c) => {
											const searchValue = c.target.value;
											setSearchValue(searchValue);

											if (searchValue && searchValue !== "") {
												const newBrokers = brokersList.filter((broker) => broker.name.toLowerCase().includes(searchValue.toLowerCase()));

												setBrokers(newBrokers);
											} else {
												setBrokers(brokersList);
											}
										}}
									/>
								</div>
								<ul className="options">
									{(() => {
										let finalBrokers;
										if (searchValue) {
											finalBrokers = brokers;
										} else {
											finalBrokers = brokers.filter((broker) => {
												const a = (broker.abilities ?? broker.Abilities ?? "").split(",");

												if (type === "forex") {
													return a.includes("1") && a.includes("2") && a.includes("4");
												} else if (type === "crypto") {
													return a.includes("3") && a.includes("5");
												}
												return false;
											});
										}

										if (selectedBroker?.commonName) {
											const exists = finalBrokers.some((b) => b.commonName === selectedBroker.commonName);

											if (!exists) {
												const selected = brokers.find((b) => b.commonName === selectedBroker.commonName);
												if (selected) finalBrokers.push(selected);
											}
										}

										return finalBrokers.map((broker, index) => (
											<li
												key={index}
												data-value={broker.value}
												className={`div-icon ${selectedBroker?.commonName === broker.commonName ? "selected" : ""}`}
												onClick={() => handleSelectedValue(broker.commonName)}>
												<span>{broker.name}</span>
											</li>
										));
									})()}

									{(() => {
										if (searchValue.trim() !== "") return;

										const threshold = type === "forex" ? 2 : 1;

										const hasLowAbilities = brokers.some((broker) => {
											const abilitiesCount = (broker.abilities?.split(",") ?? []).length;
											return abilitiesCount <= threshold;
										});

										if (hasLowAbilities) {
											return (
												<li
													onClick={openBrokersList}
													className={`div-icon`}>
													<span>سایر بروکرها</span>
												</li>
											);
										}

										return null;
									})()}
								</ul>
							</div>
						</div>
						<input
							type="hidden"
							name=""
							id="selected-option-input"
						/>
					</div>
					{kind === "code" && (
						<div className="div-icon items-start">
							<img
								src="/content/images/icons/helper text icon.svg"
								alt="helper text"
							/>
							<span className="description-span">
								لطفا بروکری را انتخاب کنید که در حال حاضر در آن
								<strong> فعالیت </strong> دارید، در غیر این صورت
								<strong> حساب چراغ شما فعال نخواهد شد. </strong>
							</span>
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default BrokersSelectBox;
