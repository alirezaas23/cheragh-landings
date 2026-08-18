import { useNavigate } from "react-router-dom";

const DesignBEnding = ({ message, noStopLoss = false, noLimit = false }) => {
	const navigate = useNavigate();

	const handleRegister = () => {
		navigate("/landings/setup/register", { replace: true });
	};

	return (
		<div className="main-content bg-black">
			<div className="content-body">
				<div className="scrollable-content">
					<div className="content">
						{(() => {
							if (noStopLoss || noLimit) {
								return (
									<div className="warning-box">
										{noStopLoss === true && <p>⚠️ هشدار جدی: گفتی «استاپ‌لاس ثابت نمی‌گذارم». بدون حد ضرر، حتی یک حرکت بد بازار می‌تونه حساب رو نابود کنه.</p>}
										{noLimit === true && <p>⚠️ هشدار جدی: گفتی «محدودیتی ندارم». این یعنی بعد از ضرر احتمال overtrade و ترید انتقامی خیلی بالاست.</p>}
									</div>
								);
							}
						})()}
						<div className="description fs-16">{message}</div>
					</div>
				</div>

				<button
					onClick={handleRegister}
					className="button button-shine fw-bold button-white w-100 div-icon">
					<span>شرکت در لایو ترید</span>
					<img
						src="/content/images/icons/arrow-left.svg"
						alt="arrow left"
					/>
				</button>
			</div>
		</div>
	);
};

export default DesignBEnding;
