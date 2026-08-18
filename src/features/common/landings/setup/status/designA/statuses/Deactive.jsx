import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Deactive = ({ redirectUrl, hasActive, userAbilities, type }) => {
	const [broker, setBroker] = useState();

	useEffect(() => {
		const requiredTypes = {
			crypto: ["CryptoChannel", "CryptoLive"],
			forex: ["ForexChannel", "ForexLive", "Expert"],
		};

		const lowerType = type.toLowerCase();
		const typesToCheck = requiredTypes[lowerType];

		const filteredAbilities = userAbilities.filter((a) => typesToCheck.includes(a.setupType || a.SetupType));
		const findBroker = filteredAbilities.find((a) => (a.status || a.Status) === "Deactive") || null;

		if (findBroker) {
			setBroker(findBroker);
		}
	}, [userAbilities, type]);

	const handleLoginDashboard = async () => {
		// setTokenLoading(true);

		window.location.replace(`https://cheragh.com/user/dashboard`);
	};

	return (
		<div className="content-body">
			<div className="card">
				<div className="card-body items-center red-bg">
					<img
						src="/content/images/icons/Reject-Setup.svg"
						alt="Broker"
					/>
					<div className="text-center w-100 d-flex flex-column justify-center items-center">
						{/* <span className="alert alert-red-light div-icon">
						<img
							src="/content/images/icons/warning-error-delete.svg"
							alt="rotate arrow"
						/>
						<span>کد کابین شما رد شد</span>
					</span> */}
						<h4 className="fs-18 mt-15">این امکان برای شما غیر فعال شد.</h4>
						<div className="text-center mt-20 broker-description">
							<span> {type === "forex" ? "بروکر" : "صرافی"} انتخاب شده: </span>
							<span className="text-danger">{broker?.brokerName || broker?.BrokerName}</span>
						</div>
						<div className="text-center mt-10 broker-description">
							<span className="flex-shrink-0"> کد وارد شده: </span>
							<span
								className="text-danger truncate"
								title={broker?.brokerCode || broker?.BrokerCode}>
								{broker?.brokerCode || broker?.BrokerCode}
							</span>
						</div>
						<span className="description text-center mt-20">{broker?.message || broker?.Message}</span>
					</div>
					<div className="w-100">
						{hasActive ? (
							<div className="w-100">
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
							</div>
						) : (
							<Link
								to={redirectUrl}
								className="button button-thin button-blue div-icon w-100 div-icon">
								<img
									src="/content/images/icons/refresh-rotate.svg"
									alt="home"
									style={{ filter: "brightness(0) invert(1)" }}
								/>
								<span>تلاش مجدد</span>
							</Link>
						)}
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
};

export default Deactive;
