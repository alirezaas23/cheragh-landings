import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const WingoCode = ({ brokerItem }) => {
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
			<h6>روش اول</h6>
			<div className="mt-3 mb-3 description-span">
				جهت تغییر کد ریفرال، با ایمیلی که در بروکر Wingo ثبت نام کرده اید، به ایمیل پشتیبانی (partners@wingomarkets.com) متن زیر را ارسال کنید. "لطفا کد ریفرال من را به شماره 10364 تغییر
				دهید."
			</div>
			<h6>روش دوم</h6>
			<div className="activation-tutorial-div mt-4">
				<div className="activation-tutorial-steps">
					<span>۱</span>
					<h6>در سمت راست صفحه رو آیکن پشتیبانی کلیک کنید</h6>
				</div>
				<div className="activation-tutorial-description">
					<ZoomableImage
						src="/content/tutorial/wingo/code/1.jpg"
						alt="Wingo"
						className="width-50"
					/>
				</div>
				<div className="activation-tutorial-steps">
					<span>۲</span>
					<h6>نام و ایمیلی که در wingo با آن ثبت نام کرده اید را وارد کنید و سپس زبان خود را Persian انتخاب کنید و در نهایت روی دکمه Start the chat کلیک کنید.</h6>
				</div>
				<div className="activation-tutorial-description">
					<ZoomableImage
						src="/content/tutorial/wingo/code/2.jpg"
						alt="Wingo"
						className="width-50"
					/>
				</div>
				<div className="activation-tutorial-steps">
					<span>۳</span>
					<h6>در این قسمت از پشتیبان در خواست کنید که کد ریفرال شما را به کد 10364 تغییر دهد.</h6>
				</div>
				<div className="activation-tutorial-description">
					<ZoomableImage
						src="/content/tutorial/wingo/code/3.jpg"
						alt="Wingo"
						className="width-50"
					/>
				</div>
			</div>
		</>
	);
};

export default WingoCode;
