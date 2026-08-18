import { useState, useEffect } from "react";
import { Users, Clock, Target, CheckCircle2, DollarSign, ShieldCheck, PlayCircle, Send, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DesignB = () => {
	const navigate = useNavigate();
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		setIsVisible(true);
	}, []);

	// Mock data for the profit chart
	const profitData = [
		{ month: "شهریور", profit: 12, label: "۱۲٪+" },
		{ month: "مهر", profit: 18, label: "۱۸٪+" },
		{ month: "آبان", profit: 14, label: "۱۴٪+" },
		{ month: "آذر", profit: 22, label: "۲۲٪+" },
		{ month: "دی", profit: 19, label: "۱۹٪+" },
	];

	const features = [
		{
			icon: <Users className="tw-w-6 tw-h-6 tw-text-emerald-400" />,
			title: "۲۰۰۰+ تریدر آنلاین",
			desc: "دیگر تنها نیستید! هر روز با انرژی جمعی ترید کنید.",
		},
		{
			icon: <Target className="tw-w-6 tw-h-6 tw-text-blue-400" />,
			title: "سیگنال‌دهی دقیق",
			desc: "کوچ دقیقاً می‌گوید کجا وارد شوید و کجا خارج شوید.",
		},
		{
			icon: <Clock className="tw-w-6 tw-h-6 tw-text-orange-400" />,
			title: "فقط ۳ ساعت در روز",
			desc: "از ساعت ۱۵:۰۰ تا ۱۸:۰۰ ترید می‌کنیم و تمام.",
		},
		{
			icon: <ShieldCheck className="tw-w-6 tw-h-6 tw-text-purple-400" />,
			title: "مدیریت ریسک",
			desc: "حفظ سرمایه اولویت اول ماست.",
		},
	];

	const handleRegister = () => {
		navigate("/landings/setup/register", { replace: true });
	};

	return (
		// Outer container to simulate mobile environment on desktop
		<div className="tw-min-h-screen tw-w-full tw-bg-gray-900 tw-flex tw-justify-center tw-items-start">
			<div
				dir="rtl"
				className="tw-w-full tw-max-w-md tw-bg-slate-950 tw-text-slate-50 tw-font-sans tw-selection:bg-emerald-500 tw-selection:text-white tw-pb-24 tw-shadow-2xl tw-border-x tw-border-slate-800 tw-relative tw-min-h-screen">
				{/* Hero Section */}
				<div className="tw-relative tw-pt-12 tw-pb-4 tw-overflow-hidden tw-px-4">
					{/* Background Gradients */}
					<div className="tw-absolute tw-top-0 tw-left-1/2 tw--translate-x-1/2 tw-w-full tw-h-full tw-pointer-events-none">
						<div className="tw-absolute tw-top-10 tw-right-0 tw-w-40 tw-h-40 tw-bg-emerald-600/20 tw-rounded-full tw-blur-[60px]"></div>
						<div className="tw-absolute tw-bottom-10 tw-left-0 tw-w-40 tw-h-40 tw-bg-blue-600/10 tw-rounded-full tw-blur-[60px]"></div>
					</div>

					<div className="tw-relative tw-z-10 tw-text-center">
						<div className={`tw-transition-all tw-duration-1000 tw-transform ${isVisible ? "tw-translate-y-0 tw-opacity-100" : "tw-translate-y-10 tw-opacity-0"}`}>
							<div className="tw-inline-flex tw-items-center tw-gap-2 tw-px-3 tw-py-1 tw-rounded-full tw-bg-slate-800/50 tw-border tw-border-slate-700 tw-mb-6 tw-animate-pulse">
								<span className="tw-relative tw-flex tw-h-2 tw-w-2">
									<span className="tw-animate-ping tw-absolute tw-inline-flex tw-h-full tw-w-full tw-rounded-full tw-bg-red-400 tw-opacity-75"></span>
									<span className="tw-relative tw-inline-flex tw-rounded-full tw-h-2 tw-w-2 tw-bg-red-500"></span>
								</span>
								<span className="tw-text-xs tw-font-medium tw-text-slate-300">۲۰۰۰+ نفر آنلاین</span>
							</div>

							<h1 className="tw-text-3xl tw-font-extrabold tw-tracking-tight tw-mb-4 tw-leading-tight">
								چرا تنهایی ترید می‌کنی؟ <br />
								<span className="tw-text-transparent tw-bg-clip-text tw-bg-gradient-to-r tw-from-emerald-400 tw-to-cyan-400">با بزرگان بازار سود کن!</span>
							</h1>

							<p className="tw-text-sm tw-text-slate-400 tw-mb-4 tw-leading-relaxed">
								هر روز ساعت ۱۵ تا ۱۸ روی طلا و یورو.
								<br />
								کوچ حرفه‌ای میگه کِی بخری و کِی بفروشی.
							</p>

							{/* Buttons removed as per request */}
						</div>
					</div>
				</div>

				{/* Market Ticker Strip */}
				<div className="tw-w-full tw-bg-slate-900 tw-border-y tw-border-slate-800 tw-py-2 tw-overflow-hidden">
					<div className="tw-flex tw-items-center tw-gap-6 tw-text-slate-400 tw-text-xs tw-font-mono tw-whitespace-nowrap tw-px-4 tw-no-scrollbar">
						<div className="tw-flex tw-items-center tw-gap-1 tw-shrink-0">
							<span className="tw-text-yellow-500 tw-font-bold">XAUUSD</span>
						</div>
						<div className="tw-flex tw-items-center tw-gap-1 tw-shrink-0">
							<span className="tw-text-blue-500 tw-font-bold">EURUSD</span>
						</div>
						<div className="tw-flex tw-items-center tw-gap-1 tw-shrink-0">
							<span className="tw-text-red-500 tw-font-bold">US30</span>
						</div>
						<div className="tw-flex tw-items-center tw-gap-1 tw-shrink-0 tw-text-slate-500 tw-border-r tw-border-slate-700 tw-pr-2">
							<span>وین‌ریت ۸۰٪</span>
						</div>
					</div>
				</div>

				{/* Performance Stats Section */}
				<div
					id="performance"
					className="tw-py-12 tw-px-4 tw-bg-slate-950">
					<div className="tw-text-center tw-mb-8">
						<h2 className="tw-text-2xl tw-font-bold tw-mb-2">کارنامه ۵ ماه گذشته</h2>
						<p className="tw-text-xs tw-text-slate-400">اعداد واقعی هستند.</p>
					</div>

					<div className="tw-bg-slate-900 tw-rounded-2xl tw-p-4 tw-border tw-border-slate-800 tw-shadow-xl">
						<div className="tw-flex tw-justify-between tw-gap-2 tw-h-48 tw-w-full">
							{profitData.map((data, index) => (
								<div
									key={index}
									className="tw-flex-1 tw-w-full tw-flex tw-flex-col tw-items-center tw-gap-2 tw-group">
									<div className="tw-relative tw-w-full tw-bg-slate-800 tw-rounded-t-lg tw-h-full tw-flex tw-items-end tw-justify-center tw-overflow-hidden">
										<div
											style={{ height: `${data.profit * 3.5}%` }}
											className="tw-w-full tw-mx-1 tw-bg-gradient-to-t tw-from-emerald-600 tw-to-emerald-400 tw-rounded-t tw-relative tw-transition-all tw-duration-1000 tw-flex tw-justify-center">
											<span className="tw-absolute tw--top-6 tw-text-xs tw-font-bold tw-text-emerald-400 tw-drop-shadow-sm">{data.label}</span>
										</div>
									</div>
									<div className="tw-text-center tw-mt-1">
										<span className="tw-block tw-text-[10px] tw-text-slate-500">{data.month}</span>
									</div>
								</div>
							))}
						</div>
						<div className="tw-mt-4 tw-pt-4 tw-border-t tw-border-slate-800 tw-flex tw-items-center tw-justify-between tw-text-xs tw-text-slate-400">
							<div className="tw-flex tw-items-center tw-gap-1">
								<CheckCircle2 className="tw-w-4 tw-h-4 tw-text-emerald-500" />
								<span>برآیند کلی: مثبت</span>
							</div>
						</div>
					</div>
				</div>

				{/* Why Join Section */}
				<div className="tw-py-12 tw-px-4 tw-bg-slate-900 tw-relative">
					<div className="tw-text-center tw-mb-8">
						<h2 className="tw-text-2xl tw-font-bold tw-mb-2">امکانات ویژه</h2>
						<p className="tw-text-xs tw-text-slate-400">چرا ما متفاوتیم؟</p>
					</div>

					<div className="tw-grid tw-grid-cols-1 tw-gap-4">
						{features.map((feature, idx) => (
							<div
								key={idx}
								className="tw-bg-slate-950 tw-p-4 tw-rounded-xl tw-border tw-border-slate-800 tw-flex tw-items-start tw-gap-4">
								<div className="tw-bg-slate-900 tw-p-2 tw-rounded-lg tw-shrink-0">{feature.icon}</div>
								<div>
									<h3 className="tw-text-base tw-font-bold tw-text-white tw-mb-1">{feature.title}</h3>
									<p className="tw-text-slate-400 tw-text-xs tw-leading-relaxed">{feature.desc}</p>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* How it works */}
				<div className="tw-py-12 tw-px-4">
					<div className="tw-bg-gradient-to-br tw-from-indigo-900 tw-to-slate-900 tw-rounded-2xl tw-p-6 tw-border tw-border-indigo-500/30 tw-text-center tw-relative tw-overflow-hidden">
						<div className="tw-absolute tw-top-0 tw-right-0 tw-w-40 tw-h-40 tw-bg-indigo-500/20 tw-rounded-full tw-blur-[50px]"></div>

						<h3 className="tw-text-xl tw-font-bold tw-text-white tw-mb-4">کوچ دقیقاً چی میگه؟</h3>

						<div className="tw-flex tw-flex-col tw-gap-3 tw-text-right">
							<div className="tw-bg-slate-950/50 tw-p-3 tw-rounded-lg tw-flex tw-items-start tw-gap-3 tw-border tw-border-indigo-500/30">
								<PlayCircle className="tw-text-emerald-400 tw-w-5 tw-h-5 tw-shrink-0 tw-mt-1" />
								<div>
									<span className="tw-block tw-text-emerald-400 tw-font-bold tw-text-xs tw-mb-1">سیگنال خرید (Buy)</span>
									<span className="tw-text-slate-300 tw-text-xs tw-leading-snug">«طلا رسید به ۲۰۳۰، آماده بای باشید... الان بخرید!»</span>
								</div>
							</div>
							<div className="tw-bg-slate-950/50 tw-p-3 tw-rounded-lg tw-flex tw-items-start tw-gap-3 tw-border tw-border-indigo-500/30">
								<DollarSign className="tw-text-yellow-400 tw-w-5 tw-h-5 tw-shrink-0 tw-mt-1" />
								<div>
									<span className="tw-block tw-text-yellow-400 tw-font-bold tw-text-xs tw-mb-1">سیو سود (Take Profit)</span>
									<span className="tw-text-slate-300 tw-text-xs tw-leading-snug">«ریسک فری کنید. نوش جونتون!»</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* CTA / Registration Section */}
				<div
					id="register"
					className="tw-pt-8 tw-pb-32 tw-px-4 tw-bg-slate-950 tw-text-center">
					<h2 className="tw-text-2xl tw-font-bold tw-mb-4 tw-text-white">ارتباط با پشتیبانی</h2>
					<p className="tw-text-sm tw-text-slate-400 tw-mb-8">برای دریافت لینک لایو ترید و هماهنگی، به پشتیبانی پیام دهید.</p>

					<div className="tw-flex tw-flex-col tw-gap-4 tw-max-w-xs tw-mx-auto">
						<a
							href="https://t.me/cheragh_admin"
							target="_blank"
							className="tw-w-full tw-bg-[#229ED9] tw-hover:bg-[#1e8dbf] tw-text-white tw-font-bold tw-py-4 tw-rounded-xl tw-shadow-lg tw-flex tw-items-center tw-justify-center tw-gap-3 tw-transition-transform tw-active:scale-95">
							<Send className="tw-w-6 tw-h-6" />
							<span>پیام در تلگرام</span>
						</a>

						<a
							href="https://wa.me/+989392812422"
							target="_blank"
							className="tw-w-full tw-bg-[#25D366] tw-hover:bg-[#20bd5a] tw-text-white tw-font-bold tw-py-4 tw-rounded-xl tw-shadow-lg tw-flex tw-items-center tw-justify-center tw-gap-3 tw-transition-transform tw-active:scale-95">
							<MessageCircle className="tw-w-6 tw-h-6" />
							<span>پیام در واتس‌اپ</span>
						</a>
					</div>

					<div className="tw-mt-8 tw-flex tw-items-center tw-justify-center tw-gap-4 tw-text-slate-500 tw-grayscale tw-opacity-70 tw-text-xs">
						<div className="tw-flex tw-items-center tw-gap-1">
							<ShieldCheck className="tw-w-4 tw-h-4" />
							<span>پاسخگویی سریع</span>
						</div>
						<div className="tw-flex tw-items-center tw-gap-1">
							<Users className="tw-w-4 tw-h-4" />
							<span>مشاوره رایگان</span>
						</div>
					</div>
				</div>

				{/* Sticky Mobile CTA */}
				<div className="tw-fixed tw-bottom-0 tw-left-1/2 tw--translate-x-1/2 tw-w-full tw-max-w-md tw-p-4 tw-bg-slate-900/95 tw-backdrop-blur tw-border-t tw-border-slate-800 tw-z-50">
					<button
						onClick={handleRegister}
						className="tw-w-full tw-bg-blue-600 tw-hover:bg-blue-500 tw-text-white tw-font-bold tw-py-5 tw-text-xl tw-rounded-xl tw-shadow-[0_0_20px_rgba(37,99,235,0.6)] tw-animate-pulse tw-transition-colors">
						شرکت در لایو ترید
					</button>
				</div>
			</div>
		</div>
	);
};

export default DesignB;
