import LiveActive from "./active/LiveActive";
import LiveDeactive from "./deactive/LiveDeactive";
import { useEffect, useState, useRef } from "react";
import Skeleton from "react-loading-skeleton";
import { userTrialService } from "../../../../../services/userTrialService";
import toast from "react-hot-toast";

const LiveStatusFlow = () => {
	const [loading, setLoading] = useState(true);
	const [hasTrial, setHasTrial] = useState();
	const [errorMessage, setErrorMessage] = useState();

	const requestDoneRef = useRef(false);

	useEffect(() => {
		if (requestDoneRef.current) return;

		const handleGetUserTrial = async () => {
			try {
				const response = await userTrialService.getUserTrial();
				const { data } = response;

				if (data) {
					const { status, message } = data;

					if (status === "Deactive") {
						setHasTrial(false);

						if (message) {
							setErrorMessage(message);
						}
					} else if (status === "Active") {
						setHasTrial(true);
					}
				} else {
					setHasTrial(false);
				}
			} catch (error) {
				if (error.response.data.message !== "" && error.response.data.message) {
					toast.error(error.response.data.message);
				}
			} finally {
				setLoading(false);
			}
		};

		handleGetUserTrial();
		requestDoneRef.current = true;
	}, []);

	if (!loading) {
		if (hasTrial) {
			return <LiveActive />;
		} else {
			return <LiveDeactive errorMessage={errorMessage} />;
		}
	} else {
		return (
			<div className="tw-flex tw-justify-center tw-items-center tw-h-full tw-w-full tw-p-6">
				<div className="tw-flex tw-justify-center tw-w-full">
					<div
						className="
							tw-w-full tw-max-w-md
							tw-bg-white
							tw-rounded-2xl
							tw-shadow-lg
							tw-border tw-border-gray-100
							tw-p-6 sm:tw-p-8
							tw-flex tw-flex-col tw-gap-6
							tw-text-center
						">
						<Skeleton
							width={100}
							height={100}
							borderRadius={50}
						/>

						<Skeleton height={30} />

						<Skeleton count={3} />

						<Skeleton
							height={50}
							borderRadius={12}
						/>
					</div>
				</div>
			</div>
		);
	}
};

export default LiveStatusFlow;
