import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getCryptoRegisterBrokersList, getForexCodeBrokersList } from "../../../../../redux/features/brokerSlice";
import toast from "react-hot-toast";
import DesignA from "./designA/DesignA";
import Skeleton from "react-loading-skeleton";

const StatusDesignFlow = ({ redirectUrl }) => {
	const [brokersList, setBrokersList] = useState([]);
	const [loading, setLoading] = useState(true);

	const requestDoneRef = useRef(false);

	const { type, kind } = useParams();

	const cryptoBrokersState = useSelector((state) => state.broker.cryptoRegisterBrokers);
	const forexCodeBrokersState = useSelector((state) => state.broker.forexCodeBrokers);

	const dispatch = useDispatch();

	useEffect(() => {
		if (type === "crypto") {
			if (requestDoneRef.current) return;

			if (cryptoBrokersState.data == null && cryptoBrokersState.status === "idle") {
				dispatch(getCryptoRegisterBrokersList());
			} else if (cryptoBrokersState.data == null && cryptoBrokersState.status === "error") {
				if (cryptoBrokersState.error) {
					toast.error(cryptoBrokersState.error);
				}

				requestDoneRef.current = true;
				return;
			}

			if (cryptoBrokersState.status === "completed") {
				setBrokersList(cryptoBrokersState.data);
				setLoading(false);
				requestDoneRef.current = true;
			}
		}
	}, [dispatch, type, kind, cryptoBrokersState]);

	useEffect(() => {
		if (type === "forex") {
			if (requestDoneRef.current) return;

			if (forexCodeBrokersState.data == null && forexCodeBrokersState.status === "idle") {
				dispatch(getForexCodeBrokersList());
			} else if (forexCodeBrokersState.data == null && forexCodeBrokersState.status === "error") {
				if (forexCodeBrokersState.error) {
					toast.error(forexCodeBrokersState.error);
				}

				requestDoneRef.current = true;
				return;
			}

			if (forexCodeBrokersState.status === "completed") {
				setBrokersList(forexCodeBrokersState.data);
				setLoading(false);
				requestDoneRef.current = true;
			}
		}
	}, [dispatch, type, kind, forexCodeBrokersState]);

	if (loading) {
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
	} else {
		return (
			<DesignA
				redirectUrl={redirectUrl}
				brokersList={brokersList}
				type={type}
			/>
		);
	}
};

export default StatusDesignFlow;
