import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getCryptoRegisterBrokersList, getForexRegisterBrokersList, getForexCodeBrokersList } from "../../../../../redux/features/brokerSlice";
import toast from "react-hot-toast";
import DesignA from "./designA/DesignA";
import DesignC from "./designC/DesignC";

const BrokerDesignFlow = ({ baseUrl, landingName, type, kind, currentStep, totalSteps, showFull }) => {
	const [brokersList, setBrokersList] = useState([]);
	const [loading, setLoading] = useState(true);

	const cryptoBrokersState = useSelector((state) => state.broker.cryptoRegisterBrokers);
	const forexRegisterBrokersState = useSelector((state) => state.broker.forexRegisterBrokers);
	const forexCodeBrokersState = useSelector((state) => state.broker.forexCodeBrokers);

	const dispatch = useDispatch();

	useEffect(() => {
		if (type === "crypto") {
			if (cryptoBrokersState.data == null && cryptoBrokersState.status === "idle") {
				dispatch(getCryptoRegisterBrokersList());
			} else if (cryptoBrokersState.data == null && cryptoBrokersState.status === "error") {
				if (cryptoBrokersState.error) {
					toast.error(cryptoBrokersState.error);
				}
			}

			if (cryptoBrokersState.status === "completed") {
				setBrokersList(cryptoBrokersState.data);
				setLoading(false);
			}
		}
	}, [dispatch, type, kind, cryptoBrokersState]);

	useEffect(() => {
		if (type === "forex") {
			if (kind === "register") {
				if (forexRegisterBrokersState.data == null && forexRegisterBrokersState.status === "idle") {
					dispatch(getForexRegisterBrokersList());
				} else if (forexRegisterBrokersState.data == null && forexRegisterBrokersState.status === "error") {
					if (forexRegisterBrokersState.error) {
						toast.error(forexRegisterBrokersState.error);
					}
				}

				if (forexRegisterBrokersState.status === "completed") {
					setBrokersList(forexRegisterBrokersState.data);
					setLoading(false);
				}
			} else if (kind === "code") {
				if (forexCodeBrokersState.data == null && forexCodeBrokersState.status === "idle") {
					dispatch(getForexCodeBrokersList());
				} else if (forexCodeBrokersState.data == null && forexCodeBrokersState.status === "error") {
					if (forexCodeBrokersState.error) {
						toast.error(forexCodeBrokersState.error);
					}
				}

				if (forexCodeBrokersState.status === "completed") {
					setBrokersList(forexCodeBrokersState.data);
					setLoading(false);
				}
			}
		}
	}, [dispatch, type, kind, forexRegisterBrokersState, forexCodeBrokersState]);

	if (landingName === "A") {
		return (
			<DesignA
				baseUrl={baseUrl}
				loading={loading}
				brokersList={brokersList}
				type={type}
				kind={kind}
				currentStep={currentStep}
				totalSteps={totalSteps}
			/>
		);
	} else if (landingName === "C") {
		return (
			<DesignC
				baseUrl={baseUrl}
				loading={loading}
				brokersList={brokersList}
				type={type}
				kind={kind}
				currentStep={currentStep}
				totalSteps={totalSteps}
				showFull={showFull}
			/>
		);
	}
};

export default BrokerDesignFlow;
