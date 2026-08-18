import { useState, useEffect } from "react";
import { userService } from "../../../../../../../services/userService";
import toast from "react-hot-toast";
import Skeleton from "react-loading-skeleton";

const Waiting = ({ hasActive, userAbilities, type }) => {
	const [telegramConnectLoading, setTelegramConnectLoading] = useState(false);
	const [broker, setBroker] = useState();
	const [telegramLink, setTelegramLink] = useState("");
	const [isTelegramConnected, setIsTelegramConnected] = useState();

	useEffect(() => {
		const requiredTypes = {
			crypto: ["CryptoChannel", "CryptoLive"],
			forex: ["ForexChannel", "ForexLive", "Expert"],
		};

		const lowerType = type.toLowerCase();
		const typesToCheck = requiredTypes[lowerType];

		const filteredAbilities = userAbilities.filter((a) => typesToCheck.includes(a.setupType || a.SetupType));
		const findBroker = filteredAbilities.find((a) => (a.status || a.Status) === "Waiting") || null;

		if (findBroker) {
			setBroker(findBroker);
		}
	}, [userAbilities, type]);

	useEffect(() => {
		if (!hasActive) {
			setTelegramConnectLoading(true);

			const handleTelegramConnect = async () => {
				setTelegramConnectLoading(true);

				try {
					const response = await userService.telegramConnect();
					const data = response.data.data || response.data.Data || {};
					const token = data.token || data.Token;
					const isConnected = data.isConnected ?? data.IsConnected;

					setTelegramLink(token ? `${import.meta.env.VITE_TELEGRAM_BOT_ADDRESS}?start=${token}` : "");
					setIsTelegramConnected(isConnected);
				} catch (error) {
					if (error.status === 404) {
						setIsTelegramConnected(true);
					} else {
						if (error.response.data.message !== "" && error.response.data.message) {
							toast.error(error.response.data.message);
						}
					}
				} finally {
					setTelegramConnectLoading(false);
				}
			};

			handleTelegramConnect();
		}
	}, [hasActive]);

	const handleLoginDashboard = async () => {
		window.location.replace(`https://cheragh.com/user/dashboard`);
	};

	return (
		<div className="content-body">
			<div className="card">
				<div className="card-body items-center blue-bg">
					<img
						src="/content/images/icons/waiting-setup.svg"
						alt="Broker"
					/>
					<div className="text-center w-100 d-flex flex-column justify-center items-center">
						<span className="alert alert-blue-light div-icon">
							<img
								src="/content/images/icons/loading-rotate-arrow.svg"
								alt="rotate arrow"
							/>
							<span>در انتظار تایید</span>
						</span>
						<h4 className="fs-18 mt-15">⏳ در حال بررسی و تایید کد {type === "forex" ? "بروکر" : "صرافی"} شما</h4>
						<div className="text-center mt-20 broker-description">
							<span> {type === "forex" ? "بروکر" : "صرافی"} انتخاب شده: </span>
							<span className="text-info">{broker?.brokerName || broker?.BrokerName}</span>
						</div>
						<div className="text-center mt-10 broker-description">
							<span className="flex-shrink-0"> کد وارد شده: </span>
							<span
								className="text-info truncate"
								title={broker?.brokerCode || broker?.BrokerCode}>
								{broker?.brokerCode || broker?.BrokerCode}
							</span>
						</div>
						<span className="description text-center mt-20">
							کد کابین شما در حال اعتبارسنجی است. لطفاً برای مشاهده وضعیت حساب، تلگرام خود را متصل کنید. در صورت گذشت بیش از ۷۲ ساعت، با پشتیبانی تماس بگیرید.🌟
						</span>
					</div>
					<div className="w-100">
						{hasActive ? (
							<button
								type="button"
								className="button button-thin button-blue div-icon w-100 div-icon"
								onClick={handleLoginDashboard}>
								<img
									src="/content/images/icons/home-book-read.svg"
									alt="home"
								/>
								<span>رفتن به پنل کاربری</span>
							</button>
						) : (
							<>
								{telegramConnectLoading == true ? (
									<Skeleton
										width="100%"
										height={45}
										borderRadius={8}
									/>
								) : (
									!isTelegramConnected && (
										<a
											style={{ fontSize: "14px" }}
											target="_blank"
											href={telegramLink}
											disabled={telegramConnectLoading ? "disabled" : ""}
											type="button"
											className="button button-thin button-blue w-100 mt-15 div-icon">
											<img
												src="/content/images/icons/telegram-circle.svg"
												alt="support"
												style={{ filter: "brightness(0) invert(1)" }}
											/>
											<span>اتصال به ربات تلگرام</span>
										</a>
									)
								)}
							</>
						)}
						<a
							href="https://t.me/cheragh_admin"
							target="_blank"
							className="button button-thin button-black w-100 mt-15 div-icon"
							style={{ fontSize: "13px" }}>
							<img
								src="/content/images/icons/support-team.svg"
								alt="support"
							/>
							<span>ارتباط با پشتیبانی</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Waiting;
