import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import StepsDesignA from "../../steps/DesignA";
import { getUserAbilitiesList } from "../../../../../../redux/features/userSlice";
import { hasPanelAccess } from "../../../../../../utils/panelAccess";
import Skeleton from "react-loading-skeleton";
import Active from "./statuses/Active";
import Waiting from "./statuses/Waiting";
import Reject from "./statuses/Reject";
import Deactive from "./statuses/Deactive";

const DesignA = ({ redirectUrl, brokersList, type }) => {
	const [finalStatus, setFinalStatus] = useState(null);
	const [hasActive, setHasActive] = useState(false);
	const [finalStatusCalculated, setFinalStatusCalculated] = useState(false);

	const userAbilitiesState = useSelector((state) => state.user.abilities);

	const { broker } = useParams();

	const dispatch = useDispatch();

	function getBrokerFinalStatus(userAbilities, brokerAbilitiesNumbers, brokerType) {
		const statusOf = (x) => x.status || x.Status;
		const setupTypeOf = (x) => x.setupType || x.SetupType;

		// دکمهٔ «رفتن به پنل کاربری»: Active/PreActive یا سابقهٔ فعال‌سازی (FirstActiveDate)
		setHasActive(hasPanelAccess(userAbilities));

		const abilityMap = {
			1: "ForexLive",
			2: "Expert",
			3: "CryptoChannel",
			4: "ForexChannel",
			5: "CryptoLive",
		};

		const typeRequiredAbilities = {
			forex: [1, 2, 4],
			crypto: [3, 5],
		};

		const brokerAbilitiesArray = (brokerAbilitiesNumbers ?? "").split(",");

		const brokerAllowedAbilities = brokerAbilitiesArray.map((n) => abilityMap[n]);
		const requiredAbilityNumbers = typeRequiredAbilities[brokerType];
		const requiredAbilityTypes = requiredAbilityNumbers.map((n) => abilityMap[n]);

		const matched = userAbilities.filter((u) => brokerAllowedAbilities.includes(setupTypeOf(u)) && requiredAbilityTypes.includes(setupTypeOf(u)));

		if (matched.length === 0) return "NoRequiredAbility";

		// Precedence matches the user panel: Waiting > Reject > Deactive > Active.
		if (matched.some((a) => statusOf(a) === "Waiting")) return "Waiting";
		if (matched.some((a) => statusOf(a) === "Reject")) return "Reject";
		if (matched.some((a) => statusOf(a) === "Deactive")) return "Deactive";
		if (matched.every((a) => statusOf(a) === "Active" || statusOf(a) === "PreActive")) return "Active";

		return "Unknown";
	}

	useEffect(() => {
		const FIVE_MINUTES = 5 * 60 * 1000;
		const now = Date.now();

		const isExpired = !userAbilitiesState.expire || now - userAbilitiesState.expire > FIVE_MINUTES;
		if (isExpired) {
			dispatch(getUserAbilitiesList());
		}

		if (userAbilitiesState.status === "completed") {
			if (userAbilitiesState.data && brokersList) {
				const findBroker = brokersList.find((br) => (br.name || br.Name) === broker.replaceAll("-", " ") || (br.commonName || br.CommonName) === broker.replaceAll("-", " "));
				if (findBroker) {
					const result = getBrokerFinalStatus(userAbilitiesState.data, findBroker.abilities ?? findBroker.Abilities, type);
					setFinalStatus(result);
				}
			}

			setFinalStatusCalculated(true);
		}
	}, [userAbilitiesState, brokersList, broker, type, dispatch]);

	return (
		<div className="main-container">
			<div className="main-content">
				<div className="content-header">
					<StepsDesignA
						currentStep={1}
						totalSteps={1}
					/>
				</div>
				{(() => {
					const showSkeleton = userAbilitiesState.status === "loading" || !finalStatusCalculated;
					if (showSkeleton) {
						return (
							<div className="content-body">
								<div className="card">
									<Skeleton
										width="100%"
										height={500}
										borderRadius={24}
										style={{ lineHeight: "2" }}
									/>
								</div>
							</div>
						);
					} else if (userAbilitiesState.status === "error") {
						return (
							<div className="content-body">
								<div className="card">
									<div className="card-body items-center red-bg">
										<img
											src="/content/images/icons/error-icon.svg"
											alt="Broker"
										/>
										<div className="text-center w-100 d-flex flex-column justify-center items-center">
											<h4 className="fs-18 mt-15">مشکلی پیش آمده است!</h4>
											<span className="description text-center mt-20">مشکلی پیش آمده است. لطفا با پشتیبانی چراغ در ارتباط باشید.</span>
										</div>
										<div className="w-100">
											<a
												href="https://t.me/cheragh_admin"
												target="_blank"
												className="button button-thin button-black w-100 mt-15 div-icon"
												style={{ fontSize: "13px" }}>
												<img
													src="/content/images/icons/telegram-circle.svg"
													alt="support"
													style={{ filter: "brightness(0) invert(1)" }}
												/>
												<span>ارتباط با پشتیبانی</span>
											</a>
										</div>
									</div>
								</div>
							</div>
						);
					} else {
						if (finalStatus === "Active") {
							return <Active />;
						} else if (finalStatus === "Waiting") {
							return (
								<Waiting
									hasActive={hasActive}
									userAbilities={userAbilitiesState.data}
									type={type}
								/>
							);
						} else if (finalStatus === "Deactive") {
							return (
								<Deactive
									redirectUrl={redirectUrl}
									hasActive={hasActive}
									userAbilities={userAbilitiesState.data}
									type={type}
								/>
							);
						} else if (finalStatus === "Reject") {
							return (
								<Reject
									redirectUrl={redirectUrl}
									hasActive={hasActive}
									userAbilities={userAbilitiesState.data}
								/>
							);
						} else {
							return (
								<div className="content-body">
									<div className="card">
										<div className="card-body items-center red-bg">
											<img
												src="/content/images/icons/error-icon.svg"
												alt="Broker"
											/>
											<div className="text-center w-100 d-flex flex-column justify-center items-center">
												<h4 className="fs-18 mt-15">مشکلی پیش آمده است!</h4>
												<span className="description text-center mt-20">مشکلی پیش آمده است. لطفا با پشتیبانی چراغ در ارتباط باشید.</span>
											</div>
											<div className="w-100">
												<a
													href="https://t.me/cheragh_admin"
													target="_blank"
													className="button button-thin button-black w-100 mt-15 div-icon"
													style={{ fontSize: "13px" }}>
													<img
														src="/content/images/icons/telegram-circle.svg"
														alt="support"
														style={{ filter: "brightness(0) invert(1)" }}
													/>
													<span>ارتباط با پشتیبانی</span>
												</a>
											</div>
										</div>
									</div>
								</div>
							);
						}
					}
				})()}
			</div>
		</div>
	);
};

export default DesignA;
