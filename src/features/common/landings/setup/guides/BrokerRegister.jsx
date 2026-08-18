const BrokerRegister = ({ brokerItem }) => {
	const handleRenderButtons = () => {
		if (brokerItem.irRegisterLink) {
			return (
				<div className="tw-flex tw-flex-col tw-gap-2">
					<a
						href={brokerItem.registerLink}
						className="register-button"
						target="_blank">
						<div>
							<img
								src="/content/images/icons/arrow-circle.svg"
								alt="arrow circle"
							/>
							<span>ثبت نام در {brokerItem.name}</span>
						</div>
						<div>
							<span className="tag">نت بین الملل</span>
						</div>
					</a>
					<a
						href={brokerItem.irRegisterLink}
						className="register-button"
						target="_blank">
						<div>
							<img
								src="/content/images/icons/arrow-circle.svg"
								alt="arrow circle"
							/>
							<span>ثبت نام در {brokerItem.name}</span>
						</div>
						<div>
							<span className="tag">نت ملی</span>
						</div>
					</a>
				</div>
			);
		} else {
			return (
				<a
					href={brokerItem.registerLink}
					className="button button-yellow w-100 div-icon"
					target="_blank">
					<img
						src="/content/images/icons/arrow-circle.svg"
						alt="arrow circle"
					/>
					<span>ثبت نام در {brokerItem.name}</span>
				</a>
			);
		}
	};

	return (
		<div className="w-100">
			{handleRenderButtons()}
			<div className="alert alert-blue-light div-icon mt-15 border-radius-12 w-100 tw-flex tw-justify-center">
				<img
					src="/content/images/icons/Vector.svg"
					alt="vector"
				/>
				<span className="fs-9">پس از تکمیل ثبت‌نام، لطفاً برای ادامه مراحل به این صفحه بازگردید.</span>
			</div>
		</div>
	);
};

export default BrokerRegister;
