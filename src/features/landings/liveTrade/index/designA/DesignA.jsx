import { useState, useEffect } from "react";
import { TrendingUp, ArrowLeft, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const WhatsAppIcon = () => (
	<svg
		viewBox="0 0 24 24"
		fill="currentColor"
		className="tw-w-6 tw-h-6 tw-text-green-500 tw-mb-2">
		<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
	</svg>
);

const TelegramIcon = () => (
	<svg
		viewBox="0 0 24 24"
		fill="currentColor"
		className="tw-w-6 tw-h-6 tw-text-blue-400 tw-mb-2">
		<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 11.944 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
	</svg>
);

export default function DesignA() {
	const [count, setCount] = useState(1248);
	const [winners, setWinners] = useState([]);

	const names = ["محمد محمدی", "سارا حسینی", "علی مرادی", "نرگس رحیمی", "پویا قاسمی", "حسین عباسی", "مریم صادقی", "رضا زارعی", "کیوان اکبری", "زهرا غلامی", "کامران میرزایی", "الناز قربانی"];

	const createWinner = (timeLabel) => {
		const randomName = names[Math.floor(Math.random() * names.length)];
		const randomProfit = Math.floor(Math.random() * (900 - 50) + 50);
		return {
			id: Math.random().toString(36).substr(2, 9),
			name: randomName,
			profit: randomProfit,
			time: timeLabel,
			isNew: timeLabel === "همین الان",
		};
	};

	useEffect(() => {
		const initialList = [];
		for (let i = 0; i < 6; i++) {
			initialList.push(createWinner(`${i + 1} دقیقه`));
		}
		setWinners(initialList);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			if (Math.random() > 0.6) {
				setCount((prev) => prev + 1);
			}
		}, 3000);
		return () => clearInterval(interval);
	}, []);

	useEffect(() => {
		const interval = setInterval(() => {
			const newWinner = createWinner("همین الان");
			setWinners((prev) => {
				const updated = [newWinner, ...prev];
				if (updated.length > 15) updated.pop();
				return updated;
			});
		}, 4500);
		return () => clearInterval(interval);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<>
			<div
				className="tw-w-full tw-flex tw-justify-center tw-min-h-screen tw-bg-slate-950 tw-text-white"
				dir="rtl">
				<style>{`
					.tw-animate-pulse-green {
						animation: pulse-green 2s infinite;
					}
					@keyframes pulse-green {
						0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.7); }
						70% { box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
						100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
					}
					
					.tw-fade-in-up {
						animation: fadeInUp 0.5s ease-out forwards;
					}
					@keyframes fadeInUp {
						from { opacity: 0; transform: translateY(20px); }
						to { opacity: 1; transform: translateY(0); }
					}

					.tw-custom-scroll::-webkit-scrollbar {
						width: 4px;
					}
					.tw-custom-scroll::-webkit-scrollbar-track {
						background: #1e293b;
					}
					.tw-custom-scroll::-webkit-scrollbar-thumb {
						background: #475569;
						border-radius: 4px;
					}
				`}</style>

				<div className="tw-w-full tw-max-w-md tw-bg-slate-900 tw-min-h-screen tw-shadow-2xl tw-relative tw-pb-44 tw-border-x tw-border-slate-800">
					{/* Header */}
					<header className="tw-p-4 tw-flex tw-justify-between tw-items-center tw-bg-slate-900/90 tw-backdrop-blur-md tw-sticky tw-top-0 tw-z-20 tw-border-b tw-border-slate-800">
						<div className="tw-flex tw-items-center tw-gap-2">
							<div className="tw-w-8 tw-h-8 tw-bg-gradient-to-tr tw-from-green-500 tw-to-emerald-700 tw-rounded-full tw-flex tw-items-center tw-justify-center">
								<TrendingUp className="tw-text-white tw-w-4 tw-h-4" />
							</div>
							<span className="tw-font-bold tw-text-lg tw-tracking-tight tw-text-white">
								live <span className="tw-text-green-400">Trade</span>
							</span>
						</div>

						<div className="tw-flex tw-items-center tw-gap-1 tw-px-2 tw-py-0.5 tw-bg-red-500/20 tw-border tw-border-red-500/50 tw-rounded tw-animate-pulse">
							<div className="tw-w-1.5 tw-h-1.5 tw-bg-red-500 tw-rounded-full"></div>
							<span className="tw-text-[10px] tw-font-bold tw-text-red-500 tw-tracking-widest">LIVE</span>
						</div>
					</header>

					{/* Main Content */}
					<main className="tw-p-5 tw-space-y-6">
						{/* Hero Text */}
						<div className="tw-text-center tw-space-y-2 tw-fade-in-up">
							<h1 className="tw-text-2xl tw-font-bold tw-leading-tight">
								فرصت‌های بازار منتظر <br />
								<span className="tw-text-transparent tw-bg-clip-text tw-bg-gradient-to-r tw-from-green-400 tw-to-emerald-600">تصمیم شما</span> هستند
							</h1>
							<p className="tw-text-slate-400 tw-text-sm">همین حالا به جمع تریدرهای موفق بپیوندید.</p>
						</div>

						{/* Big Stat Card */}
						<div
							className="tw-bg-gradient-to-br tw-from-slate-800 tw-to-slate-900 tw-border tw-border-slate-700 tw-p-6 tw-rounded-2xl tw-text-center tw-shadow-lg tw-relative tw-overflow-hidden tw-fade-in-up"
							style={{ animationDelay: "0.1s" }}>
							<div className="tw-absolute tw-top-0 tw-right-0 tw-w-20 tw-h-20 tw-bg-green-500/10 tw-rounded-full tw-blur-2xl -tw-mr-10 -tw-mt-10"></div>

							<p className="tw-text-slate-400 tw-text-sm tw-mb-1">شرکت‌کنندگان آنلاین در live Trade</p>
							<div className="tw-flex tw-justify-center tw-items-end tw-gap-2">
								<span className="tw-text-5xl tw-font-black tw-text-white tw-tracking-tighter tw-transition-colors tw-duration-300">{count.toLocaleString()}</span>
								<span className="tw-text-green-400 tw-mb-2">
									<TrendingUp className="tw-w-6 tw-h-6" />
								</span>
							</div>
							<div className="tw-mt-4 tw-flex tw-justify-center -tw-space-x-2 tw-space-x-reverse">
								<img
									className="tw-w-8 tw-h-8 tw-rounded-full tw-border-2 tw-border-slate-800 tw-object-cover"
									src="https://i.pravatar.cc/100?img=11"
									alt="User"
								/>
								<img
									className="tw-w-8 tw-h-8 tw-rounded-full tw-border-2 tw-border-slate-800 tw-object-cover"
									src="https://i.pravatar.cc/100?img=33"
									alt="User"
								/>
								<img
									className="tw-w-8 tw-h-8 tw-rounded-full tw-border-2 tw-border-slate-800 tw-object-cover"
									src="https://i.pravatar.cc/100?img=12"
									alt="User"
								/>
								<img
									className="tw-w-8 tw-h-8 tw-rounded-full tw-border-2 tw-border-slate-800 tw-object-cover"
									src="https://i.pravatar.cc/100?img=59"
									alt="User"
								/>
								<div className="tw-w-8 tw-h-8 tw-rounded-full tw-border-2 tw-border-slate-800 tw-bg-slate-700 tw-text-xs tw-flex tw-items-center tw-justify-center tw-font-bold tw-text-slate-300">
									+99
								</div>
							</div>
						</div>

						<div
							className="tw-space-y-3 tw-fade-in-up"
							style={{ animationDelay: "0.2s" }}>
							<div className="tw-flex tw-justify-between tw-items-end tw-px-1">
								<h2 className="tw-font-bold tw-text-lg tw-text-slate-200">💰 آخرین سودهای دریافتی</h2>
								<span className="tw-text-xs tw-text-slate-500">بروزرسانی لحظه‌ای</span>
							</div>

							<div className="tw-bg-slate-800/50 tw-border tw-border-slate-700/50 tw-rounded-2xl tw-p-2 tw-h-64 tw-overflow-y-auto tw-custom-scroll tw-relative">
								<div className="tw-absolute tw-bottom-0 tw-left-0 tw-right-0 tw-h-10 tw-bg-gradient-to-t tw-from-slate-900/10 tw-to-transparent tw-pointer-events-none tw-z-10"></div>

								<div className="tw-space-y-2">
									{winners.map((winner) => (
										<div
											key={winner.id}
											className={`tw-flex tw-items-center tw-justify-between tw-bg-slate-800 tw-p-3 tw-rounded-xl tw-border tw-border-slate-700/50 ${
												winner.isNew ? "tw-fade-in-up" : ""
											}`}>
											<div className="tw-flex tw-items-center tw-gap-3">
												<div className="tw-w-10 tw-h-10 tw-rounded-full tw-bg-slate-700 tw-flex tw-items-center tw-justify-center tw-text-slate-400">
													<User className="tw-w-5 tw-h-5" />
												</div>
												<div className="tw-flex tw-flex-col">
													<span className="tw-text-sm tw-font-bold tw-text-slate-200">{winner.name}</span>
													<span className="tw-text-[10px] tw-text-slate-500">
														{winner.time} {winner.time !== "همین الان" && "پیش"}
													</span>
												</div>
											</div>
											<div className="tw-text-right">
												<div
													className="tw-text-green-400 tw-font-bold tw-text-sm"
													dir="ltr">
													+${winner.profit}
												</div>
												<div className="tw-text-[10px] tw-text-green-500/70 tw-bg-green-500/10 tw-px-2 tw-py-0.5 tw-rounded-full tw-inline-block tw-mt-1">برداشت موفق</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</div>

						{/* Trust Badges / Support Buttons */}
						<div
							className="tw-grid tw-grid-cols-2 tw-gap-3 tw-text-center tw-fade-in-up tw-mb-4"
							style={{ animationDelay: "0.3s" }}>
							<a
								href="https://wa.me/+989392812422"
								target="_blank"
								rel="noopener noreferrer"
								className="tw-bg-slate-800/30 tw-rounded-xl tw-p-3 tw-border tw-border-slate-700/30 hover:tw-bg-slate-800/50 tw-transition-colors tw-block group">
								<div className="tw-flex tw-justify-center">
									<WhatsAppIcon />
								</div>
								<h3 className="tw-text-xs tw-font-bold tw-text-slate-300 group-hover:tw-text-white tw-transition-colors">پشتیبانی واتساپ</h3>
							</a>
							<a
								href="https://t.me/cheragh_admin"
								target="_blank"
								rel="noopener noreferrer"
								className="tw-bg-slate-800/30 tw-rounded-xl tw-p-3 tw-border tw-border-slate-700/30 hover:tw-bg-slate-800/50 tw-transition-colors tw-block group">
								<div className="tw-flex tw-justify-center">
									<TelegramIcon />
								</div>
								<h3 className="tw-text-xs tw-font-bold tw-text-slate-300 group-hover:tw-text-white tw-transition-colors">پشتیبانی تلگرام</h3>
							</a>
						</div>
					</main>

					{/* Sticky CTA Button */}
					<div className="tw-fixed tw-bottom-0 tw-w-full tw-max-w-md tw-bg-gradient-to-t tw-from-slate-900 tw-via-slate-900 tw-to-transparent tw-p-6 tw-pb-8 tw-z-30">
						<NavLink
							to="/landings/setup/register"
							className="tw-w-full tw-bg-gradient-to-r tw-from-green-500 tw-to-emerald-600 hover:tw-from-green-400 hover:tw-to-emerald-500 tw-text-white tw-font-bold tw-text-lg tw-py-4 tw-rounded-xl tw-shadow-[0_0_20px_rgba(34,197,94,0.4)] tw-transform active:tw-scale-95 tw-transition-all tw-flex tw-items-center tw-justify-center tw-gap-3 tw-animate-pulse-green">
							<span>شرکت در لایو ترید</span>
							<ArrowLeft className="tw-w-5 tw-h-5" />
						</NavLink>
						<p className="tw-text-center tw-text-xs tw-text-slate-500 tw-mt-3">ظرفیت محدود است، همین حالا شروع کنید.</p>
					</div>
				</div>
			</div>
		</>
	);
}
