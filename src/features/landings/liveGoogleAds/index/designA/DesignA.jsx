import React, { useState, useEffect, useRef } from "react";
import { TrendingUp, MonitorPlay, ShieldCheck, MessageCircle, BarChart3, ChevronDown, Play, CheckCircle2 } from "lucide-react";
// import { useNavigate } from "react-router-dom";

const DesignA = () => {
	// const navigate = useNavigate();

	const [showSticky, setShowSticky] = useState(false);
	const heroBtnRef = useRef(null);

	const [faqOpenStates, setFaqOpenStates] = useState([false, false]);

	const toggleFaq = (index) => {
		const newStates = [...faqOpenStates];
		newStates[index] = !newStates[index];
		setFaqOpenStates(newStates);
	};

	useEffect(() => {
		const handleScroll = () => {
			if (!heroBtnRef.current) return;

			const rect = heroBtnRef.current.getBoundingClientRect();
			const isPastHero = rect.bottom < 0;

			setShowSticky(isPastHero);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		const body = document.getElementsByTagName("body")[0];
		body.classList.add("bg-black-3");

		return () => body.classList.remove("bg-black-3");
	}, []);

	// const handleNavigateToSetup = () => {
	// 	navigate("/landings/setup/register", { replace: true });
	// };

	return (
		<>
			<div
				className="tw-bg-gray-900 tw-min-h-screen tw-text-white tw-font-sans tw-antialiased tw-overflow-x-hidden selection:tw-bg-blue-500/30"
				dir="rtl">
				{/* --- Hero Section Inline --- */}
				<section className="tw-relative tw-pt-12 tw-pb-12 tw-px-4 tw-overflow-hidden">
					{/* Background Glows */}
					<div className="tw-absolute tw-top-0 tw-left-0 tw-w-full tw-h-full tw-overflow-hidden -tw-z-10 tw-opacity-20 tw-pointer-events-none">
						<div className="tw-absolute -tw-top-20 -tw-right-20 tw-w-64 tw-h-64 tw-bg-blue-500 tw-rounded-full tw-blur-3xl"></div>
						<div className="tw-absolute tw-top-40 -tw-left-20 tw-w-48 tw-h-48 tw-bg-emerald-500 tw-rounded-full tw-blur-3xl"></div>
					</div>

					<div className="tw-max-w-3xl tw-mx-auto tw-text-center tw-space-y-6">
						<div className="tw-flex tw-items-center tw-justify-center tw-gap-2 tw-mb-4 tw-text-white">
							<TrendingUp className="tw-w-8 tw-h-8 tw-text-blue-500" />
							<span className="tw-font-bold tw-text-2xl tw-tracking-tight">
								Cheragh<span className="tw-text-blue-500">.com</span>
							</span>
						</div>

						<div className="tw-inline-flex tw-items-center tw-gap-2 tw-px-3 tw-py-1 tw-rounded-full tw-bg-red-500/10 tw-border tw-border-red-500/20 tw-text-red-400 tw-text-xs tw-font-bold tw-animate-pulse">
							<span className="tw-w-2 tw-h-2 tw-rounded-full tw-bg-red-500"></span>
							جلسات زنده روزانه
						</div>

						<h1 className="tw-text-4xl sm:tw-text-5xl tw-font-extrabold tw-leading-tight tw-text-white">
							تحلیل و ترید <br />
							<span className="tw-bg-clip-text tw-text-transparent tw-bg-gradient-to-r tw-from-blue-500 tw-to-emerald-400">در کنار حرفه‌ای‌ها</span>
						</h1>

						<p className="tw-text-gray-400 tw-text-lg tw-leading-relaxed tw-max-w-2xl tw-mx-auto">
							به جای آزمون و خطا، بازار را از نگاه تحلیلگران با تجربه Cheragh.com ببینید. یادگیری استراتژی‌های معاملاتی، مدیریت سرمایه و بررسی موقعیت‌ها به صورت زنده.
						</p>

						<div className="tw-flex tw-flex-col tw-gap-3 tw-pt-4 tw-items-center">
							<a
								href={`${import.meta.env.VITE_TELEGRAM_BOT_ADDRESS}?start=utm=live-google-ads`}
								target="_blank"
								className="tw-w-full sm:tw-w-auto tw-bg-gradient-to-r tw-from-blue-600 tw-to-blue-500 hover:tw-from-blue-500 hover:tw-to-blue-400 tw-text-white tw-font-bold tw-py-4 tw-px-8 tw-rounded-xl tw-shadow-xl tw-shadow-blue-500/20 tw-transform tw-transition active:tw-scale-95 tw-flex tw-items-center tw-justify-center tw-gap-2">
								<MonitorPlay className="tw-w-6 tw-h-6" />
								شرکت در لایو ترید
							</a>
							<p className="tw-text-xs tw-text-gray-500 tw-mt-2">ظرفیت محدود • بدون نیاز به پیش‌نیاز پیچیده</p>
						</div>
					</div>
				</section>

				{/* --- Stats Section Inline --- */}
				<section className="tw-py-8 tw-border-y tw-border-gray-800 tw-bg-gray-900/50">
					<div className="tw-grid tw-grid-cols-3 tw-gap-4 tw-max-w-4xl tw-mx-auto tw-px-4 tw-text-center tw-divide-x tw-divide-x-reverse tw-divide-gray-800">
						<div>
							<div className="tw-text-2xl tw-font-bold tw-text-white">+۵</div>
							<div className="tw-text-xs tw-text-gray-400">سال سابقه تیم</div>
						</div>
						<div>
							<div className="tw-text-2xl tw-font-bold tw-text-white">روزانه</div>
							<div className="tw-text-xs tw-text-gray-400">تحلیل زنده بازار</div>
						</div>
						<div>
							<div className="tw-text-2xl tw-font-bold tw-text-white">+۱۰۰۰</div>
							<div className="tw-text-xs tw-text-gray-400">دانش‌پذیر فعال</div>
						</div>
					</div>
				</section>

				{/* --- Features Section Inline --- */}
				<section className="tw-py-16 tw-px-4">
					<div className="tw-max-w-4xl tw-mx-auto tw-space-y-12">
						<div className="tw-text-center">
							<h2 className="tw-text-2xl tw-font-bold tw-mb-2 tw-text-white">چرا باید در لایو ترید شرکت کنید؟</h2>
							<p className="tw-text-gray-400 tw-text-sm">ارتقای مهارت‌های معامله‌گری با مشاهده عملکرد واقعی</p>
						</div>

						<div className="tw-grid tw-gap-6 md:tw-grid-cols-2">
							{/* Feature 1 */}
							<div className="tw-bg-gray-800/50 tw-p-6 tw-rounded-2xl tw-border tw-border-gray-700/50 hover:tw-border-blue-500/30 tw-transition tw-duration-300">
								<div className="tw-w-12 tw-h-12 tw-rounded-lg tw-flex tw-items-center tw-justify-center tw-mb-4 tw-bg-blue-500/10 tw-text-blue-500">
									<CheckCircle2 className="tw-w-8 tw-h-8" />
								</div>
								<h3 className="tw-text-lg tw-font-bold tw-mb-2 tw-text-white">یادگیری حین عمل</h3>
								<p className="tw-text-gray-400 tw-text-sm tw-leading-relaxed">تئوری‌ها کافی نیستند. نحوه پیاده‌سازی استراتژی‌ها را در شرایط واقعی بازار و نوسانات لحظه‌ای ببینید.</p>
							</div>

							{/* Feature 2 */}
							<div className="tw-bg-gray-800/50 tw-p-6 tw-rounded-2xl tw-border tw-border-gray-700/50 hover:tw-border-blue-500/30 tw-transition tw-duration-300">
								<div className="tw-w-12 tw-h-12 tw-rounded-lg tw-flex tw-items-center tw-justify-center tw-mb-4 tw-bg-emerald-500/10 tw-text-emerald-500">
									<ShieldCheck className="tw-w-8 tw-h-8" />
								</div>
								<h3 className="tw-text-lg tw-font-bold tw-mb-2 tw-text-white">مدیریت ریسک اصولی</h3>
								<p className="tw-text-gray-400 tw-text-sm tw-leading-relaxed">مهمترین بخش ترید، حفظ سرمایه است. یاد بگیرید چگونه مثل یک حرفه‌ای حجم معاملات و ریسک را کنترل کنید.</p>
							</div>

							{/* Feature 3 */}
							<div className="tw-bg-gray-800/50 tw-p-6 tw-rounded-2xl tw-border tw-border-gray-700/50 hover:tw-border-blue-500/30 tw-transition tw-duration-300">
								<div className="tw-w-12 tw-h-12 tw-rounded-lg tw-flex tw-items-center tw-justify-center tw-mb-4 tw-bg-purple-500/10 tw-text-purple-500">
									<MessageCircle className="tw-w-8 tw-h-8" />
								</div>
								<h3 className="tw-text-lg tw-font-bold tw-mb-2 tw-text-white">پرسش و پاسخ زنده</h3>
								<p className="tw-text-gray-400 tw-text-sm tw-leading-relaxed">در حین لایو، سوالات خود را بپرسید و ابهامات خود را در مورد چارت و تحلیل‌ها برطرف کنید.</p>
							</div>

							{/* Feature 4 */}
							<div className="tw-bg-gray-800/50 tw-p-6 tw-rounded-2xl tw-border tw-border-gray-700/50 hover:tw-border-blue-500/30 tw-transition tw-duration-300">
								<div className="tw-w-12 tw-h-12 tw-rounded-lg tw-flex tw-items-center tw-justify-center tw-mb-4 tw-bg-orange-500/10 tw-text-orange-500">
									<BarChart3 className="tw-w-8 tw-h-8" />
								</div>
								<h3 className="tw-text-lg tw-font-bold tw-mb-2 tw-text-white">تحلیل جامع بازار</h3>
								<p className="tw-text-gray-400 tw-text-sm tw-leading-relaxed">بررسی اخبار فاندامنتال و تکنیکال نمادهای مهم (طلا، فارکس، کریپتو) قبل از شروع هر سشن معاملاتی.</p>
							</div>
						</div>
					</div>
				</section>

				{/* --- Main CTA Section Inline --- */}
				<section className="tw-py-12 tw-px-4 tw-bg-gradient-to-b tw-from-gray-900 tw-to-gray-800">
					<div className="tw-max-w-md tw-mx-auto tw-bg-gray-800 tw-rounded-2xl tw-p-8 tw-shadow-2xl tw-border tw-border-gray-700 tw-relative tw-overflow-hidden tw-text-center">
						<div className="tw-absolute tw-top-0 tw-right-0 tw-w-32 tw-h-32 tw-bg-blue-500/20 tw-rounded-full tw-blur-3xl -tw-mr-16 -tw-mt-16 tw-pointer-events-none"></div>

						<div className="tw-relative tw-z-10 tw-space-y-6">
							<h2 className="tw-text-2xl tw-font-bold tw-text-white">آماده شروع هستید؟</h2>
							<p className="tw-text-gray-300 tw-text-sm">با کلیک بر روی دکمه زیر، مستقیم به اتاق لایو ترید یا صفحه ثبت نام هدایت می‌شوید.</p>

							<a
								href={`${import.meta.env.VITE_TELEGRAM_BOT_ADDRESS}?start=utm=live-google-ads`}
								target="_blank"
								className="tw-block tw-w-full tw-bg-blue-600 hover:tw-bg-blue-500 tw-text-white tw-font-bold tw-py-4 tw-rounded-xl tw-shadow-lg tw-shadow-blue-600/30 tw-transition tw-duration-300 tw-transform active:tw-scale-95">
								شرکت در لایو ترید
							</a>

							<p className="tw-text-xs tw-text-gray-500">با کلیک بر روی دکمه، قوانین و مقررات Cheragh.com را می‌پذیرید.</p>
						</div>
					</div>
				</section>

				{/* --- FAQ Section Inline --- */}
				<section className="tw-py-12 tw-px-4 tw-max-w-3xl tw-mx-auto">
					<h2 className="tw-text-xl tw-font-bold tw-text-center tw-mb-8 tw-text-white">سوالات متداول</h2>
					<div className="tw-space-y-4">
						{/* FAQ Item 1 */}
						<div className="tw-bg-gray-800 tw-rounded-lg tw-overflow-hidden tw-transition-colors hover:tw-bg-gray-750 tw-mt-5">
							<button
								onClick={() => toggleFaq(0)}
								className="tw-w-full tw-flex tw-justify-between tw-items-center tw-p-4 tw-font-medium tw-text-right tw-text-white focus:tw-outline-none">
								<span>آیا این جلسات سیگنال‌دهی مستقیم است؟</span>
								<ChevronDown className={`tw-w-5 tw-h-5 tw-transition-transform tw-duration-300 ${faqOpenStates[0] ? "tw-rotate-180 tw-text-blue-500" : "tw-text-gray-500"}`} />
							</button>
							<div className={`tw-transition-all tw-duration-300 tw-ease-in-out tw-overflow-hidden ${faqOpenStates[0] ? "tw-max-h-40 tw-opacity-100" : "tw-max-h-0 tw-opacity-0"}`}>
								<p className="tw-p-4 tw-pt-0 tw-text-gray-400 tw-text-sm tw-leading-relaxed tw-border-t tw-border-gray-700/50 tw-mt-2">
									خیر، هدف اصلی ما آموزش و تحلیل بازار است. ما موقعیت‌ها را بررسی می‌کنیم اما تصمیم نهایی برای ورود به معامله با خود شماست. هدف یادگیری ماهیگیری است، نه گرفتن ماهی.
								</p>
							</div>
						</div>

						{/* FAQ Item 2 */}
						<div className="tw-bg-gray-800 tw-rounded-lg tw-overflow-hidden tw-transition-colors hover:tw-bg-gray-750">
							<button
								onClick={() => toggleFaq(1)}
								className="tw-w-full tw-flex tw-justify-between tw-items-center tw-p-4 tw-font-medium tw-text-right tw-text-white focus:tw-outline-none">
								<span>آیا برای مبتدیان مناسب است؟</span>
								<ChevronDown className={`tw-w-5 tw-h-5 tw-transition-transform tw-duration-300 ${faqOpenStates[1] ? "tw-rotate-180 tw-text-blue-500" : "tw-text-gray-500"}`} />
							</button>
							<div className={`tw-transition-all tw-duration-300 tw-ease-in-out tw-overflow-hidden ${faqOpenStates[1] ? "tw-max-h-40 tw-opacity-100" : "tw-max-h-0 tw-opacity-0"}`}>
								<p className="tw-p-4 tw-pt-0 tw-text-gray-400 tw-text-sm tw-leading-relaxed tw-border-t tw-border-gray-700/50 tw-mt-2">
									بله، مشاهده نحوه کار حرفه‌ای‌ها یکی از بهترین روش‌های یادگیری است. اما پیشنهاد می‌کنیم مفاهیم اولیه را مطالعه کرده باشید.
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* --- Footer & Disclaimer Inline --- */}
				<footer className="tw-bg-gray-950 tw-text-gray-500 tw-py-10 tw-px-4 tw-border-t tw-border-gray-900 tw-text-xs sm:tw-text-sm">
					<div className="tw-max-w-4xl tw-mx-auto tw-space-y-8 tw-text-center">
						<div className="tw-flex tw-flex-col tw-items-center tw-gap-4 tw-border-b tw-border-gray-900 tw-pb-6">
							<div className="tw-font-bold tw-text-white tw-text-xl tw-mb-2">Cheragh.com</div>
							<div className="tw-flex tw-flex-wrap tw-justify-center tw-gap-6">
								<a
									href="https://cheragh.com/rules"
									className="hover:tw-text-white tw-transition">
									قوانین و مقررات
								</a>
								<a
									href="https://cheragh.com/about-us"
									className="hover:tw-text-white tw-transition">
									درباره ما
								</a>
								<a
									href="https://cheragh.com/contact-us"
									className="hover:tw-text-white tw-transition">
									تماس با ما
								</a>
							</div>
						</div>

						<div className="tw-bg-gray-900 tw-p-5 tw-rounded-xl tw-text-justify tw-leading-relaxed tw-opacity-70 tw-border tw-border-gray-800">
							<strong className="tw-block tw-mb-2 tw-text-center tw-text-gray-400">هشدار ریسک (Risk Warning):</strong>
							معامله در بازارهای مالی (فارکس، ارز دیجیتال و سهام) دارای ریسک بالایی است و ممکن است منجر به از دست رفتن تمام یا بخشی از سرمایه شما شود. خدمات ارائه‌شده در وب‌سایت
							Cheragh.com صرفاً جنبه آموزشی و تحلیلی دارد و نباید به عنوان مشاوره مالی یا سرمایه‌گذاری (Investment Advice) تلقی شود. عملکرد گذشته تضمینی برای نتایج آینده نیست. قبل از
							انجام هرگونه معامله، از دانش و تجربه کافی خود اطمینان حاصل کنید.
						</div>

						<div className="tw-pt-2">© 2026 Cheragh.com - تمامی حقوق محفوظ است.</div>
					</div>
				</footer>

				{/* --- Sticky CTA Inline --- */}
				<div
					className={`tw-fixed tw-bottom-6 tw-left-4 tw-right-4 tw-z-50 tw-transition-all tw-duration-500 sm:tw-hidden tw-transform ${
						showSticky ? "tw-translate-y-0 tw-opacity-100" : "tw-translate-y-32 tw-opacity-0"
					}`}>
					<a
						href={`${import.meta.env.VITE_TELEGRAM_BOT_ADDRESS}?start=utm=live-google-ads`}
						target="_blank"
						className="tw-block tw-w-full tw-bg-blue-600 hover:tw-bg-blue-500 tw-text-white tw-text-lg tw-font-bold tw-py-3.5 tw-rounded-xl tw-shadow-2xl tw-shadow-blue-500/40 tw-text-center tw-ring-1 tw-ring-white/10 tw-backdrop-blur-sm tw-flex tw-items-center tw-justify-center tw-gap-2">
						<Play className="tw-w-5 tw-h-5 tw-fill-current" />
						شرکت در لایو ترید
					</a>
				</div>
			</div>
		</>
	);
};

export default DesignA;
