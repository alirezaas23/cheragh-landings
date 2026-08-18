import useCopyText from "../../../../../hooks/useCopyText";

const BrokerCode = ({ brokerItem }) => {
	const textToCopy =
		brokerItem.name === "GreenUp24" ? "درخواست تغییر کد ریفرال داشتم و می‌خواهم زیر مجموعه چراغ باشم با لینک ریفرال https://greenup24.com/register?referral-code=cheragh" : brokerItem.referralCode;
	const { copied, handleCopyText } = useCopyText(textToCopy);

	const handleRenderCopyBox = () => {
		if (brokerItem.name === "GreenUp24") {
			return (
				<div className="w-100">
					<div className="broker-code-box flex-column">
						<p className="target-copy-text text-center fs-11">
							درخواست تغییر کد ریفرال داشتم و می‌خواهم زیر مجموعه چراغ باشم با لینک ریفرال https://greenup24.com/register?referral-code=cheragh
						</p>
						<span
							className="div-icon copy-box mt-15 w-100 content-center"
							onClick={handleCopyText}>
							<img
								src={`/content/images/icons/${copied ? "check" : "copy"}.svg`}
								alt="copy"
							/>
							<span className="description-span text-black">{copied ? "متن کپی شد" : "کپی کردن متن"}</span>
						</span>
					</div>
				</div>
			);
		} else {
			return (
				<div className="broker-code-box">
					<span
						onClick={handleCopyText}
						className="div-icon copy-box disable-select">
						<span className="description-span text-black">{copied ? "کپی شد" : "کپی کد"}</span>
						<img
							src={`/content/images/icons/${copied ? "check.svg" : "copy.svg"}`}
							alt="copy"
						/>
					</span>
					<p className="target-copy-text text-ellipsis">{brokerItem.referralCode}</p>
				</div>
			);
		}
	};

	return <>{brokerItem.referralCode && <div className="mt-20 w-100">{handleRenderCopyBox()}</div>}</>;
};

export default BrokerCode;
