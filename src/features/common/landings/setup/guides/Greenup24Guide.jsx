import useCopyText from "../../../../../hooks/useCopyText";

const Greenup24Guide = ({ kind, handleContinue, handleReturn, hasBackButton }) => {
	const { copied: emailCopied, handleCopyText: handleCopyEmail } = useCopyText("support@greenup24.com");
	const { copied: textCopied, handleCopyText: handleCopyText } = useCopyText(
		"درخواست تغییر کد رفرال داشتم و می‌خواهم زیر مجموعه چراغ باشم با لینک رفرال https://greenup24.com/register?referral-code=cheragh",
	);

	return (
		<div className="card-body items-center w-100 highlights">
			<div>
				<h4 className="text-center">برای تغییر کد رفرال فقط یه ایمیل لازمه</h4>
				<span className="description text-center fs-11 mt-15">
					جهت تغییر کد رفرال، با ایمیلی که در بروکر Greenup24 ثبت نام کرده‌اید، به ایمیل پشتیبانی(support@greenup24.com) متن زیر را ارسال کنید.
				</span>
			</div>

			<div className="w-100">
				<div className="broker-code-box flex-column">
					<p className="target-copy-text text-center fs-11">
						درخواست تغییر کد رفرال داشتم و می‌خواهم زیر مجموعه چراغ باشم با لینک رفرال https://greenup24.com/register?referral-code=cheragh
					</p>
					<span
						className="div-icon copy-box mt-15 w-100 content-center"
						onClick={handleCopyText}>
						<img
							src={`/content/images/icons/${textCopied ? "check" : "copy"}.svg`}
							alt="copy"
						/>
						<span className="description-span text-black">{textCopied ? "متن کپی شد" : "کپی کردن متن"}</span>
					</span>
				</div>
			</div>

			<div className="w-100">
				<div className="broker-code-box">
					<span
						className="div-icon copy-box"
						onClick={handleCopyEmail}>
						<img
							src={`/content/images/icons/${emailCopied ? "check" : "copy"}.svg`}
							alt="copy"
						/>
						<span className="description-span text-black">{emailCopied ? "کپی شد" : "کپی ایمیل"}</span>
					</span>
					<p className="target-copy-text fs-15 text-ellipsis">support@greenup24.com</p>
				</div>
			</div>

			<div className="row grid-2 grid-template-2 w-100">
				<div className="col">
					<button
						style={{ textWrap: "nowrap" }}
						onClick={handleContinue}
						className="button button-black button-p-30 w-100">
						{kind === "code" ? "کد وارد کردم" : "ثبت‌نام کردم"}
					</button>
				</div>
				{hasBackButton ? (
					<div className="col">
						<button
							onClick={handleReturn}
							className="button button-secondary w-100">
							بازگشت
						</button>
					</div>
				) : (
					<></>
				)}
			</div>
		</div>
	);
};

export default Greenup24Guide;
