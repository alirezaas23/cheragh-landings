const ContactFlow = () => {
	return (
		<div className="main-content w-100 p-0">
			<div className="content-header bg-yellow-with-image">
				<img
					src="/content/images/logos/symbol.svg"
					alt="Cheragh Logo"
				/>
			</div>
			<div className="content-body limited-width items-center padding-top-50">
				<div className="w-100 d-flex flex-column align-center">
					<img
						src="/content/images/logos/Cheragh-Text.svg"
						alt="Cheragh Text"
					/>
					<p className="mt-10">ما را در کانال های ارتباطی مختلف دنبال کنید</p>
				</div>
				<a
					target="_blank"
					href="https://wa.me/+989392812422"
					className="contact telegram mt-20">
					<img
						src="/content/images/icons/Logo-Whatsapp.svg"
						alt="Whatsapp Icon"
					/>
					<span>پشتیبانی واتساپ</span>
				</a>
				<a
					target="_blank"
					href="https://t.me/Cheragh_operator"
					className="contact whatsapp">
					<img
						src="/content/images/icons/Logo-Telegram.svg"
						alt="Telegram Icon"
					/>
					<span>پشتیبانی تلگرام</span>
				</a>
				<a
					target="_blank"
					href="https://cheragh.com/register?ref=chemail"
					className="contact live-trade-btn">
					<img
						src="/content/images/icons/Logo-LiveTrade.svg"
						alt="Telegram Icon"
					/>
					<span>شرکت در لایو ترید</span>
				</a>
				<a
					target="_blank"
					href="https://cheragh.com/register?ref=chemail"
					className="contact signal-channel-btn">
					<img
						src="/content/images/icons/Logo-SignalChannel.svg"
						alt="Telegram Icon"
					/>
					<span>ثبت نام در کانال سیگنال</span>
				</a>
			</div>
		</div>
	);
};

export default ContactFlow;
