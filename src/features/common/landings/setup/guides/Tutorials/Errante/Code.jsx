const ErranteCode = ({ brokerItem }) => {
	return (
		<>
			<div>
				<h4 className="fw-bold"> آموزش وارد کردن کد ریفرال در بروکر {brokerItem.name} </h4>
			</div>
			<div className="description-span mt-3">
				جهت تغییر کد ریفرال، با ایمیلی که در بروکر errante ثبت نام کرده اید، به ایمیل پشتیبانی (Support@errante.com) متن زیر را ارسال کنید. "Please place me under IB with ID number (82570)."
			</div>
		</>
	);
};

export default ErranteCode;
