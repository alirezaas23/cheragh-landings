import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserAbilitiesList, resetUserAbilitiesState } from "../redux/features/userSlice";
import Skeleton from "react-loading-skeleton";

const CheckUserAbilityContainer = ({ children, baseUrl }) => {
	const [returnOutlet, setReturnOutlet] = useState(null);

	const userAbilitiesState = useSelector((state) => state.user.abilities);

	const { type } = useParams();

	const navigate = useNavigate();
	const dispatch = useDispatch();

	useEffect(() => {
		if (!userAbilitiesState.data && userAbilitiesState.status === "idle") {
			dispatch(getUserAbilitiesList());
		}
	}, [userAbilitiesState.data, userAbilitiesState.status, dispatch]);

	useEffect(() => {
		if (userAbilitiesState.status === "completed") {
			if (!userAbilitiesState.data.length) {
				setReturnOutlet(true);
				return;
			} else {
				const requiredTypes = {
					crypto: ["CryptoChannel", "CryptoLive"],
					forex: ["ForexChannel", "ForexLive", "Expert"],
				};

				const lowerType = type.toLowerCase();
				const typesToCheck = requiredTypes[lowerType];

				const filteredAbilities = userAbilitiesState.data.filter((a) =>
					typesToCheck.includes(a.setupType || a.SetupType),
				);

				if (filteredAbilities.length !== typesToCheck.length) {
					setReturnOutlet(true);
					return;
				} else {
					const isInProgress = filteredAbilities.every((a) => {
						const status = a.status || a.Status;
						return status === "Active" || status === "Waiting" || status === "PreActive";
					});

					if (isInProgress) {
						const broker =
							filteredAbilities.find((a) => (a.status || a.Status) === "Waiting") ||
							filteredAbilities.find((a) => (a.status || a.Status) === "Active") ||
							filteredAbilities.find((a) => (a.status || a.Status) === "PreActive");

						const brokerName = broker.brokerName || broker.BrokerName || broker.broker || broker.Broker;
						const setupType = broker.setupType || broker.SetupType;
						const kind =
							setupType === "ForexLive" || setupType === "ForexChannel" || setupType === "Expert"
								? "code"
								: "register";

						navigate(
							`/${baseUrl}/setup/${type}/kind/${kind}/broker/${brokerName.replace(" ", "-")}/status`,
							{ replace: true },
						);
					} else {
						setReturnOutlet(true);
						return;
					}
				}
			}
		}
	}, [userAbilitiesState.data, userAbilitiesState.status, type, baseUrl, navigate]);

	useEffect(() => {
		return () => {
			if (userAbilitiesState.status === "error") {
				dispatch(resetUserAbilitiesState());
			}
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	if (userAbilitiesState.status === "idle" || userAbilitiesState.status === "loading") {
		return (
			<div className="main-content">
				<div className="content-body">
					<div className="card">
						<Skeleton width="100%" height={500} borderRadius={24} style={{ lineHeight: "2" }} />
					</div>
				</div>
			</div>
		);
	}

	if (returnOutlet) {
		return children;
	}
};

export default CheckUserAbilityContainer;
