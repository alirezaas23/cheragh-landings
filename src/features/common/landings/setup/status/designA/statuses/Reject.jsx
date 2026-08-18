import { Link } from "react-router-dom";

const Reject = ({ redirectUrl, hasActive, userAbilities }) => {
	const handleLoginDashboard = async () => {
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
						<h4 className="fs-18 mt-15">کد بروکر شما اشتباه بود</h4>
						<span className="description text-center mt-15">{userAbilities && (() => { const r = userAbilities.find((item) => (item.status || item.Status) === "Reject"); return r?.message || r?.Message; })()}</span>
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

export default Reject;
