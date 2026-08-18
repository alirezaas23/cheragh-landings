const OrbexCode = ({ brokerItem, setBrokerStatus, setBroker }) => {
	const handleReplaceClick = () => {
		setBrokerStatus("register");

		setBroker(null);
		setTimeout(() => {
			setBroker("greenup24");
		}, 0);
	};

	return (
		<>
			<div>
				<h4 className="fw-bold"> آموزش وارد کردن کد ریفرال در بروکر {brokerItem.name} </h4>
			</div>
			<div className="mt-3">
				<p>
					کد <strong> {brokerItem.referralCode} </strong>
					را در بروکر خود وارد کنید.
				</p>
			</div>
			<div className="alert alert-gray div-icon mt-3">
				<img
					src="/content/images/icons/dot.svg"
					alt="dot"
				/>
				<span> نحوه وارد کردن کد ریفرال در بروکر خود : </span>
			</div>
			<div className="description-span">
				برای استفاده از امکانات سایت چراغ، لازم است که به عنوان زیرمجموعه چراغ در بروکر ثبت نام کنید. با توجه به اینکه امکان تغییر کد معرف در بروکر Orbex وجود ندارد، کاربرانی که قبلاً در این
				بروکر ثبت‌نام کرده‌اند، نمی‌توانند زیرمجموعه ما شوند. در صورت تمایل، می‌توانید از سایر بروکرها برای ثبت‌نام و قرار گرفتن در زیرمجموعه چراغ استفاده کنید. برای ثبت‌ نام در بروکرهای
				جایگزین، لطفاً روی لینک زیر کلیک کنید.
			</div>

			<div className="mt-3">
				<button
					type="button"
					onClick={handleReplaceClick}
					className="button button-yellow width-fit-content">
					ثبت نام در بروکر جایگزین
				</button>
			</div>
		</>
	);
};

export default OrbexCode;
