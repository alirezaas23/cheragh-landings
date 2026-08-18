import React from "react";
import { Card, CardContent } from "../../components/ui/Card";
import { TrendingUp, Globe, Shield, Zap, DollarSign, BarChart3, Clock, ArrowUpRight, CheckCircle2, AlertTriangle, Coins, Wallet, Building2, Users } from "lucide-react";

// Market data
const marketData = {
	marketCap: "$144.5B",
	marketCapRank: 3,
	volume24h: "$52.8B",
	circulatingSupply: "144.5B USDT",
	allTimeHigh: "$1.21",
	allTimeLow: "$0.88",
	dominance: "4.2%",
	networks: 16,
	exchanges: 350,
	dailyTransactions: "2.5M+",
};

const stablecoins = [
	{ name: "USDT (Tether)", marketCap: "$144.5B", share: "68.2%", color: "tw-bg-success" },
	{ name: "USDC (Circle)", marketCap: "$42.1B", share: "19.9%", color: "tw-bg-blue-500" },
	{ name: "DAI (MakerDAO)", marketCap: "$5.3B", share: "2.5%", color: "tw-bg-yellow-500" },
	{ name: "FDUSD (First Digital)", marketCap: "$2.9B", share: "1.4%", color: "tw-bg-purple-500" },
	{ name: "سایر", marketCap: "$17B", share: "8%", color: "tw-bg-muted-foreground" },
];

const networks = [
	{ name: "Ethereum (ERC-20)", fee: "~$5", speed: "~15 دقیقه" },
	{ name: "Tron (TRC-20)", fee: "~$1", speed: "~3 دقیقه" },
	{ name: "Solana (SPL)", fee: "<$0.01", speed: "~1 ثانیه" },
	{ name: "Polygon (PoS)", fee: "<$0.1", speed: "~5 ثانیه" },
	{ name: "Avalanche (C-Chain)", fee: "~$0.5", speed: "~2 ثانیه" },
	{ name: "Arbitrum One", fee: "~$0.3", speed: "~10 ثانیه" },
];

const timeline = [
	{ year: "۲۰۱۴", event: "راه‌اندازی با نام Realcoin", icon: Zap },
	{ year: "۲۰۱۵", event: "لیست شدن در Bitfinex", icon: Building2 },
	{ year: "۲۰۱۷", event: "گسترش به اتریوم (ERC-20)", icon: Globe },
	{ year: "۲۰۱۹", event: "راه‌اندازی روی Tron", icon: Zap },
	{ year: "۲۰۲۱", event: "رسیدن به $80B ارزش بازار", icon: TrendingUp },
	{ year: "۲۰۲۴", event: "پشتیبانی از ۱۶+ شبکه", icon: CheckCircle2 },
];

// Stat Card
// eslint-disable-next-line no-unused-vars
function StatCard({ icon: Icon, label, value, subtext }) {
	return (
		<div className="tw-bg-card tw-border tw-rounded-xl tw-p-4 tw-hover:shadow-lg tw-transition-all tw-duration-300 tw-hover:-translate-y-1 tw-group">
			<div className="tw-flex tw-items-center tw-gap-3 tw-mb-2">
				<div className="tw-p-2 tw-rounded-lg tw-bg-primary/10 tw-group-hover:tw-bg-primary/20 tw-transition-colors">
					<Icon className="tw-h-5 tw-w-5 tw-text-primary" />
				</div>
				<span className="tw-text-sm tw-text-muted-foreground">{label}</span>
			</div>
			<div className="tw-text-2xl tw-font-bold tw-text-foreground">{value}</div>
			{subtext && <div className="tw-text-xs tw-text-muted-foreground tw-mt-1">{subtext}</div>}
		</div>
	);
}

// Section Title
function SectionTitle({ children, icon: Icon }) {
	return (
		<h2 className="tw-text-xl tw-font-semibold !tw-mb-4 tw-flex tw-items-center tw-gap-2">
			{Icon && <Icon className="tw-h-5 tw-w-5 tw-text-success" />}
			<span className="tw-cursor-default">{children}</span>
		</h2>
	);
}

const UsdtContent = () => {
	return (
		<div className="tw-mt-8 tw-space-y-8">
			{/* Hero Section */}
			<Card className="tw-overflow-hidden">
				<div className="tw-relative tw-p-6 tw-bg-gradient-to-br tw-from-primary/5 tw-via-background tw-to-success/5">
					<div className="tw-absolute tw-top-0 tw-left-0 tw-w-full tw-h-full tw-opacity-5">
						<div className="tw-absolute tw-top-10 tw-left-10 tw-w-32 tw-h-32 tw-bg-success tw-rounded-full tw-blur-3xl" />
						<div className="tw-absolute bottom-10 tw-right-10 tw-w-40 tw-h-40 tw-bg-primary tw-rounded-full tw-blur-3xl" />
					</div>
					<div className="tw-relative">
						<div className="tw-flex tw-items-center tw-gap-3 tw-mb-4">
							<div className="tw-p-3 tw-rounded-2xl tw-bg-success/20 tw-animate-pulse-glow">
								<DollarSign className="tw-h-8 tw-w-8 tw-text-success" />
							</div>
							<div>
								<h1 className="tw-text-3xl font-bold">
									<span className="tw-gradient-text">تتر (USDT)</span> چیست؟
								</h1>
								<p className="tw-text-muted-foreground">بزرگ‌ترین استیبل‌کوین جهان</p>
							</div>
						</div>
						<p className="tw-text-muted-foreground tw-leading-relaxed tw-text-lg tw-max-w-3xl">
							تتر (USDT) یک <strong className="tw-text-foreground">استیبل‌کوین</strong> است که ارزش آن به دلار آمریکا متصل شده. با ارزش بازار{" "}
							<strong className="tw-text-success">{marketData.marketCap}</strong> و رتبه <strong className="tw-text-foreground">#{marketData.marketCapRank}</strong> در بازار کریپتو، تتر
							محبوب‌ترین انتخاب برای ذخیره ارزش دیجیتال در برابر نوسانات بازار است.
						</p>
					</div>
				</div>
			</Card>

			{/* Stats */}
			<section>
				<SectionTitle icon={BarChart3}>آمار لحظه‌ای بازار تتر</SectionTitle>
				<div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-4 tw-gap-4">
					<StatCard
						icon={TrendingUp}
						label="ارزش بازار"
						value={marketData.marketCap}
						subtext={`رتبه #${marketData.marketCapRank}`}
					/>
					<StatCard
						icon={BarChart3}
						label="حجم ۲۴ ساعته"
						value={marketData.volume24h}
					/>
					<StatCard
						icon={Coins}
						label="عرضه در گردش"
						value={marketData.circulatingSupply}
					/>
					<StatCard
						icon={Globe}
						label="شبکه‌های فعال"
						value={`${marketData.networks}+`}
						subtext="بلاک‌چین مختلف"
					/>
					<StatCard
						icon={Building2}
						label="صرافی‌های پشتیبان"
						value={`${marketData.exchanges}+`}
					/>
					<StatCard
						icon={Users}
						label="تراکنش روزانه"
						value={marketData.dailyTransactions}
					/>
					<StatCard
						icon={ArrowUpRight}
						label="بالاترین قیمت"
						value={marketData.allTimeHigh}
						subtext="ژانویه ۲۰۱۵"
					/>
					<StatCard
						icon={Shield}
						label="سهم از بازار"
						value={marketData.dominance}
						subtext="از کل کریپتو"
					/>
				</div>
			</section>

			{/* Stablecoins */}
			<Card className="tw-p-6">
				<SectionTitle icon={Coins}>مقایسه استیبل‌کوین‌ها</SectionTitle>
				<p className="tw-text-muted-foreground tw-mb-6">
					بازار استیبل‌کوین‌ها بیش از <strong className="tw-text-foreground">$210 میلیارد</strong> ارزش دارد. تتر با اختلاف زیاد بزرگ‌ترین است:
				</p>
				<div className="tw-space-y-4">
					{stablecoins.map((coin, index) => (
						<div
							key={coin.name}
							className="tw-group"
							style={{ animationDelay: `${index * 100}ms` }}>
							<div className="tw-flex tw-justify-between tw-items-center tw-mb-1.5">
								<span className="tw-font-medium tw-text-sm">{coin.name}</span>
								<div className="tw-flex tw-items-center tw-gap-3 tw-text-sm">
									<span className="tw-text-muted-foreground">{coin.marketCap}</span>
									<span className="tw-font-bold tw-text-foreground">{coin.share}</span>
								</div>
							</div>
							<div className="tw-h-3 tw-bg-muted tw-rounded-full tw-overflow-hidden">
								<div
									className={`tw-h-full ${coin.color} tw-rounded-full tw-transition-all tw-duration-1000 tw-ease-out tw-group-hover:opacity-80`}
									style={{ width: coin.share }}
								/>
							</div>
						</div>
					))}
				</div>
			</Card>

			{/* Networks */}
			<Card className="tw-p-6">
				<SectionTitle icon={Zap}>شبکه‌های تتر</SectionTitle>
				<p className="tw-text-muted-foreground tw-mb-4">
					تتر روی بیش از ۱۶ شبکه مختلف فعال است. انتخاب شبکه بر <strong className="tw-text-foreground">کارمزد</strong> و <strong className="tw-text-foreground">سرعت</strong> تأثیر دارد:
				</p>
				<div className="tw-grid sm:tw-grid-cols-2 lg:tw-grid-cols-3 tw-gap-3">
					{networks.map((network) => (
						<div
							key={network.name}
							className="tw-p-4 tw-rounded-xl tw-border tw-bg-card tw-hover:bg-accent/50 tw-transition-colors tw-group">
							<div className="tw-font-medium tw-text-sm tw-mb-2 tw-group-hover:text-success tw-transition-colors">{network.name}</div>
							<div className="tw-flex tw-justify-between tw-text-xs tw-text-muted-foreground">
								<span>
									کارمزد: <strong className="tw-text-foreground">{network.fee}</strong>
								</span>
								<span>
									سرعت: <strong className="tw-text-foreground">{network.speed}</strong>
								</span>
							</div>
						</div>
					))}
				</div>
				<div className="tw-mt-4 tw-p-3 tw-bg-success/10 tw-border tw-border-success/30 tw-rounded-lg tw-flex tw-items-start tw-gap-2">
					<CheckCircle2 className="tw-h-4 tw-w-4 tw-text-success tw-mt-0.5 tw-shrink-0" />
					<p className="tw-text-xs tw-text-success">
						<strong>توصیه:</strong> برای انتقال ارزان، از شبکه <strong>TRC-20 (Tron)</strong> استفاده کنید. برای سرعت بالا، <strong>Solana</strong> بهترین گزینه است.
					</p>
				</div>
			</Card>

			{/* Timeline */}
			<Card className="tw-p-6">
				<SectionTitle icon={Clock}>تاریخچه تتر</SectionTitle>
				<div className="tw-relative">
					<div className="tw-absolute tw-right-3 tw-top-0 tw-bottom-0 tw-w-0.5 tw-bg-gradient-to-b tw-from-success tw-via-primary tw-to-muted" />
					<div className="tw-space-y-6">
						{timeline.map((item, index) => (
							<div
								key={item.year}
								className="tw-relative tw-flex tw-items-center tw-gap-4 tw-pr-8 tw-animate-fade-in-up"
								style={{ animationDelay: `${index * 100}ms` }}>
								<div className="tw-absolute tw-right-0 tw-p-1.5 tw-rounded-full tw-bg-background tw-border-2 tw-border-success">
									<item.icon className="tw-h-3 tw-w-3 tw-text-success" />
								</div>
								<div className="tw-flex-1 tw-p-3 tw-rounded-lg tw-bg-card tw-border tw-hover:bg-accent/50 tw-transition-colors">
									<span className="tw-text-xs tw-font-bold tw-text-success">{item.year}</span>
									<p className="tw-text-sm tw-text-foreground">{item.event}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</Card>

			<Card className="tw-p-6">
				<SectionTitle icon={Shield}>نحوه کار تتر</SectionTitle>
				<div className="tw-grid md:tw-grid-cols-3 tw-gap-4 tw-mb-6">
					<div className="tw-p-4 tw-rounded-xl tw-bg-gradient-to-br tw-from-success/10 tw-to-transparent tw-border tw-text-center">
						<div className="tw-text-3xl tw-font-bold tw-text-success tw-mb-2">1:1</div>
						<div className="tw-text-sm tw-text-muted-foreground">هر USDT با یک دلار پشتیبانی می‌شود</div>
					</div>
					<div className="tw-p-4 tw-rounded-xl tw-bg-gradient-to-br tw-from-primary/10 tw-to-transparent tw-border tw-text-center">
						<div className="tw-text-3xl tw-font-bold tw-text-primary tw-mb-2">۸۴٪</div>
						<div className="tw-text-sm tw-text-muted-foreground">از ذخایر در پول نقد و اوراق است</div>
					</div>
					<div className="tw-p-4 tw-rounded-xl tw-bg-gradient-to-br tw-from-accent/30 tw-to-transparent tw-border tw-text-center">
						<div className="tw-text-3xl tw-font-bold tw-text-accent-foreground tw-mb-2">۲۴/۷</div>
						<div className="tw-text-sm tw-text-muted-foreground">انتقال بدون محدودیت زمانی</div>
					</div>
				</div>
				<div className="tw-prose tw-prose-sm tw-max-w-none">
					<p className="tw-text-muted-foreground tw-leading-relaxed">
						تتر از مکانیزم <strong className="tw-text-foreground">پشتوانه ۱:۱</strong> استفاده می‌کند. طبق آخرین گزارش‌های Tether Limited، ترکیب ذخایر شامل اوراق خزانه‌داری آمریکا،
						سپرده‌های بانکی، طلا، بیت‌کوین و سایر دارایی‌های نقدشونده است.
					</p>
				</div>
			</Card>

			{/* Use Cases */}
			<Card className="tw-p-6">
				<SectionTitle icon={Wallet}>کاربردهای تتر</SectionTitle>
				<div className="tw-grid sm:tw-grid-cols-2 tw-gap-4">
					{[
						{ title: "معاملات کریپتو", desc: "ارز واسطه در ۹۵٪ صرافی‌ها", icon: BarChart3 },
						{ title: "ذخیره ارزش", desc: "حفظ دارایی در برابر تورم", icon: Shield },
						{ title: "انتقال بین‌المللی", desc: "سریع‌تر و ارزان‌تر از بانک", icon: Globe },
						{ title: "دیفای (DeFi)", desc: "وام‌دهی و کسب سود", icon: TrendingUp },
						{ title: "پرداخت آنلاین", desc: "خرید کالا و خدمات", icon: Coins },
						{ title: "فریلنسینگ", desc: "دریافت درآمد ارزی", icon: Users },
					].map((item) => (
						<div
							key={item.title}
							className="tw-flex tw-items-start tw-gap-3 tw-p-3 tw-rounded-lg tw-border hover:tw-bg-accent/50 tw-transition-colors">
							<div className="tw-p-2 tw-rounded-lg tw-bg-success/10">
								<item.icon className="tw-h-4 tw-w-4 tw-text-success" />
							</div>
							<div>
								<div className="tw-font-medium tw-text-sm">{item.title}</div>
								<div className="tw-text-xs tw-text-muted-foreground">{item.desc}</div>
							</div>
						</div>
					))}
				</div>
			</Card>

			{/* USDT in Iran */}
			<Card className="tw-p-6 tw-border-success/30 tw-bg-gradient-to-br tw-from-success/5 tw-to-transparent">
				<SectionTitle icon={Globe}>تتر در ایران</SectionTitle>
				<div className="tw-space-y-4">
					<p className="tw-text-muted-foreground tw-leading-relaxed">
						تتر در ایران به <strong className="tw-text-foreground">محبوب‌ترین ارز دیجیتال</strong> تبدیل شده است. دلایل اصلی این محبوبیت:
					</p>
					<div className="tw-grid sm:tw-grid-cols-2 tw-gap-3">
						{[
							"دور زدن محدودیت‌های ارزی",
							"حفظ ارزش در برابر تورم ریال",
							"انتقال سریع پول بین‌المللی",
							"خرید از سایت‌های خارجی",
							"دریافت درآمد فریلنسری",
							"سرمایه‌گذاری در بازار کریپتو",
						].map((item) => (
							<div
								key={item}
								className="tw-flex tw-items-center tw-gap-2 tw-text-sm">
								<CheckCircle2 className="tw-h-4 tw-w-4 tw-text-success tw-shrink-0" />
								<span>{item}</span>
							</div>
						))}
					</div>
					<div className="tw-mt-4 tw-p-4 tw-bg-card tw-rounded-xl tw-border">
						<div className="tw-text-sm tw-font-medium tw-mb-2">💡 نکته مهم</div>
						<p className="tw-text-xs tw-text-muted-foreground">
							قیمت تتر در صرافی‌های ایرانی معمولاً ۰.۵٪ تا ۲٪ بالاتر از قیمت جهانی است. این تفاوت به دلیل هزینه‌های انتقال و ریسک‌های تحریم طبیعی است.
						</p>
					</div>
				</div>
			</Card>

			{/* Pros and Cons */}
			<div className="tw-grid md:tw-grid-cols-2 tw-gap-4">
				<Card className="tw-p-6 tw-border-success/30">
					<SectionTitle icon={CheckCircle2}>مزایای تتر</SectionTitle>
					<ul className="tw-space-y-3">
						{[
							{ title: "ثبات قیمت", desc: "نوسان کمتر از ۱٪" },
							{ title: "نقدینگی بالا", desc: "حجم روزانه $50B+" },
							{ title: "پشتیبانی گسترده", desc: "۳۵۰+ صرافی" },
							{ title: "سرعت بالا", desc: "تسویه در چند ثانیه" },
							{ title: "کارمزد پایین", desc: "از $0.01 در برخی شبکه‌ها" },
						].map((item) => (
							<li
								key={item.title}
								className="tw-flex tw-items-start tw-gap-3">
								<CheckCircle2 className="tw-h-4 tw-w-4 tw-text-success tw-mt-0.5 tw-shrink-0" />
								<div>
									<div className="tw-font-medium tw-text-sm">{item.title}</div>
									<div className="tw-text-xs tw-text-muted-foreground">{item.desc}</div>
								</div>
							</li>
						))}
					</ul>
				</Card>

				<Card className="tw-p-6 tw-border-destructive/30">
					<SectionTitle icon={AlertTriangle}>ریسک‌های تتر</SectionTitle>
					<ul className="tw-space-y-3">
						{[
							{ title: "متمرکز بودن", desc: "وابسته به شرکت Tether" },
							{ title: "ریسک نظارتی", desc: "تغییر قوانین کشورها" },
							{ title: "شفافیت ذخایر", desc: "سؤالات درباره پشتوانه" },
							{ title: "رقابت CBDC", desc: "ارزهای دیجیتال بانک مرکزی" },
							{ title: "ریسک فنی", desc: "مشکلات شبکه‌های بلاک‌چین" },
						].map((item) => (
							<li
								key={item.title}
								className="tw-flex tw-items-start tw-gap-3">
								<AlertTriangle className="tw-h-4 tw-w-4 tw-text-destructive tw-mt-0.5 tw-shrink-0" />
								<div>
									<div className="tw-font-medium tw-text-sm">{item.title}</div>
									<div className="tw-text-xs tw-text-muted-foreground">{item.desc}</div>
								</div>
							</li>
						))}
					</ul>
				</Card>
			</div>

			{/* Tips for Buying */}
			<Card className="tw-p-6">
				<SectionTitle icon={Wallet}>نکات خرید تتر</SectionTitle>
				<div className="tw-grid sm:tw-grid-cols-2 tw-gap-4">
					{[
						{ num: "۱", title: "صرافی معتبر", desc: "از صرافی‌های شناخته‌شده با سابقه خوب استفاده کنید" },
						{ num: "۲", title: "مقایسه قیمت", desc: "قیمت چند صرافی را قبل از خرید بررسی کنید" },
						{ num: "۳", title: "کارمزد شبکه", desc: "به کارمزد انتقال توجه کنید (TRC-20 ارزان‌تر است)" },
						{ num: "۴", title: "کیف پول امن", desc: "تتر را در کیف پول شخصی نگهداری کنید" },
					].map((item) => (
						<div
							key={item.num}
							className="tw-flex tw-items-start tw-gap-3 tw-p-4 tw-rounded-xl tw-border tw-bg-card">
							<div className="tw-w-8 tw-h-8 tw-rounded-full tw-bg-primary/10 tw-flex tw-items-center tw-justify-center tw-shrink-0">
								<span className="tw-text-sm tw-font-bold tw-text-primary">{item.num}</span>
							</div>
							<div>
								<div className="tw-font-medium tw-text-sm">{item.title}</div>
								<div className="tw-text-xs tw-text-muted-foreground">{item.desc}</div>
							</div>
						</div>
					))}
				</div>
			</Card>

			{/* FAQ Schema for SEO */}
			<Card className="tw-p-6">
				<SectionTitle>سؤالات متداول درباره تتر</SectionTitle>
				<div className="tw-space-y-4">
					{[
						{ q: "آیا تتر امن است؟", a: "تتر بزرگ‌ترین استیبل‌کوین با بیش از ۱۰ سال سابقه است. با این حال، مانند هر دارایی دیجیتال، ریسک‌هایی دارد." },
						{ q: "بهترین شبکه برای انتقال تتر کدام است؟", a: "TRC-20 (Tron) برای کارمزد پایین و Solana برای سرعت بالا توصیه می‌شود." },
						{ q: "تفاوت USDT و USDC چیست؟", a: "هر دو استیبل‌کوین دلاری هستند. USDT نقدینگی بیشتر و USDC شفافیت بالاتری دارد." },
						{ q: "چرا قیمت تتر در ایران بالاتر است؟", a: "به دلیل هزینه‌های انتقال، ریسک تحریم و عرضه و تقاضای محلی." },
					].map((item, i) => (
						<details
							key={i}
							className="tw-group tw-border tw-rounded-lg">
							<summary className="tw-p-4 tw-cursor-pointer tw-font-medium tw-text-sm hover:tw-bg-accent/50 tw-transition-colors tw-list-none tw-flex tw-justify-between tw-items-center">
								{item.q}
								<ArrowUpRight className="tw-h-4 tw-w-4 tw-text-muted-foreground group-open:tw-rotate-90 tw-transition-transform" />
							</summary>
							<div className="tw-px-4 tw-pb-4 tw-text-sm tw-text-muted-foreground">{item.a}</div>
						</details>
					))}
				</div>
			</Card>

			{/* Disclaimer */}
			<Card className="tw-p-4 tw-bg-muted/50">
				<div className="tw-flex tw-items-start tw-gap-3">
					<AlertTriangle className="tw-h-5 tw-w-5 tw-text-muted-foreground tw-shrink-0" />
					<div>
						<div className="tw-font-medium tw-text-sm tw-mb-1">سلب مسئولیت</div>
						<p className="tw-text-xs tw-text-muted-foreground tw-leading-relaxed">
							اطلاعات این صفحه صرفاً آموزشی است و توصیه مالی نیست. سرمایه‌گذاری در ارزهای دیجیتال ریسک دارد. قبل از هرگونه سرمایه‌گذاری تحقیق کنید. آمار ارائه شده بر اساس منابع عمومی و
							ممکن است تغییر کرده باشد.
						</p>
					</div>
				</div>
			</Card>
		</div>
	);
};

export default UsdtContent;
