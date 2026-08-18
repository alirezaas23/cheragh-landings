const GreenUp24Code = ({ brokerItem }) => {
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
				جهت تغییر کد ریفرال، با ایمیلی که در بروکر GreenUp24 ثبت نام کرده اید، به ایمیل پشتیبانی (support@greenup24.com) متن زیر را ارسال کنید. "درخواست تغییر کد رفرال داشتم و میخواهم زیر
				مجموعه چراغ باشم با لینک رفرال https://greenup24.com/register?referral-code=cheragh"
			</div>
		</>
	);
};

export default GreenUp24Code;
