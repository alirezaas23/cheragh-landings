import useCopyText from "../../../../../hooks/useCopyText";

const ErranteGuide = ({ kind, handleContinue, handleReturn, hasBackButton }) => {
	const { copied: emailCopied, handleCopyText: handleCopyEmail } = useCopyText("Support@errante.com");
	const { copied: textCopied, handleCopyText: handleCopyText } = useCopyText("Please place me under IB with ID number (82570)");

	return (
		<div className="card-body items-center w-100 highlights">
			<div>
				<h4 className="text-center">برای تغییر کد رفرال فقط یه ایمیل لازمه</h4>
				<span className="description text-center fs-11 mt-15">
					جهت تغییر کد رفرال، با ایمیلی که در بروکر CapitalXtend ثبت نام کرده‌اید، به ایمیل پشتیبانی(support@errante.com) متن زیر را ارسال کنید.
				</span>
			</div>

			<div className="w-100">
				<div className="broker-code-box flex-column">
					<p className="target-copy-text text-center fs-11">Please place me under IB with ID number (82570)</p>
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
					<p className="target-copy-text fs-15 text-ellipsis">support@errante.com</p>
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

export default ErranteGuide;
