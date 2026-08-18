const Active = () => {
	const handleLoginDashboard = async () => {
		window.location.replace(`https://cheragh.com/user/dashboard`);
	};

	return (
		<div className="content-body">
			<div className="card">
				<div className="card-body items-center green-bg">
					<img
						src="/content/images/icons/Active-setup.svg"
						alt="Broker"
					/>
					<div className="text-center w-100 d-flex flex-column justify-center items-center">
						<span className="alert alert-green-light div-icon">
							<img
								src="/content/images/icons/Shield.svg"
								alt="rotate arrow"
							/>
							<span>کد کابین شما تایید شد</span>
						</span>
						<h4 className="fs-18 mt-15">کد بروکر شما تایید شد</h4>
						<span className="description text-center mt-15">لطفا برای ورود به پنل کاربری، روی دکمه زیر کلیک کنید.</span>
					</div>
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
				</div>
			</div>
		</div>
	);
};

export default Active;
