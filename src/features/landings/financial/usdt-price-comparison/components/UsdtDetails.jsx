import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

function formatPrice(price) {
	return new Intl.NumberFormat("fa-IR").format(Math.round(price));
}

const UsdtDetails = ({ averagePrice }) => {
	const data = {
		priceUsd: 0.9998,
		marketCap: "$144B",
		dailyVolume: "$58B",
		rank: "#3",
		networks: 16,
		changes: {
			"1d": -0.07,
			"7d": -0.05,
		},
	};

	return (
		<div className="tw-h-fit tw-overflow-hidden tw-rounded-lg tw-border tw-bg-card">
			{/* Header */}
			<div className="tw-p-3 tw-bg-gradient-to-br tw-from-success/10 tw-to-transparent tw-border-b">
				<div className="tw-flex tw-items-center tw-gap-2">
					<div className="tw-p-1.5 tw-rounded-lg tw-bg-success/20">
						<DollarSign className="tw-h-4 tw-w-4 tw-text-success" />
					</div>
					<div>
						<div className="tw-font-bold tw-text-sm">USDT</div>
						<div className="tw-text-[10px] tw-text-muted-foreground">Tether</div>
					</div>
					<div className="tw-mr-auto tw-text-left">
						<div className="tw-font-bold tw-text-sm">${data.priceUsd}</div>
						<div className={`tw-text-[10px] tw-flex tw-items-center tw-gap-0.5 ${data.changes["1d"] >= 0 ? "tw-text-success" : "tw-text-destructive"}`}>
							{data.changes["1d"] >= 0 ? <TrendingUp className="tw-h-2.5 tw-w-2.5" /> : <TrendingDown className="tw-h-2.5 tw-w-2.5" />}
							{data.changes["1d"]}%
						</div>
					</div>
				</div>
			</div>

			{/* Content */}
			<div className="tw-p-3 tw-space-y-2">
				{averagePrice && averagePrice > 0 && (
					<div className="tw-p-2 tw-rounded-lg tw-bg-muted/50 tw-text-center">
						<div className="tw-text-[10px] tw-text-muted-foreground">قیمت میانگین</div>
						<div className="tw-font-bold tw-text-base">
							{formatPrice(averagePrice)} <span className="tw-text-xs tw-font-normal">تومان</span>
						</div>
					</div>
				)}

				{/* Stats Grid */}
				<div className="tw-grid tw-grid-cols-2 tw-gap-2 tw-text-center">
					<div className="tw-p-2 tw-rounded-lg tw-border tw-bg-card">
						<span className="tw-text-muted-foreground tw-text-xs">ارزش بازار</span>
						<div className="tw-font-bold tw-text-sm">{data.marketCap}</div>
					</div>
					<div className="tw-p-2 tw-rounded-lg tw-border tw-bg-card">
						<span className="tw-text-muted-foreground tw-text-xs">حجم ۲۴ ساعته</span>
						<div className="tw-font-bold tw-text-sm">{data.dailyVolume}</div>
					</div>
					<div className="tw-p-2 tw-rounded-lg tw-border tw-bg-card">
						<span className="tw-text-muted-foreground tw-text-xs">رتبه بازار</span>
						<div className="tw-font-bold tw-text-sm">{data.rank}</div>
					</div>
					<div className="tw-p-2 tw-rounded-lg tw-border tw-bg-card">
						<span className="tw-text-muted-foreground tw-text-xs">شبکه‌ها</span>
						<div className="tw-font-bold tw-text-sm">{data.networks}+</div>
					</div>
				</div>

				{/* Tags */}
				<div className="tw-pt-2">
					<div className="tw-flex tw-flex-wrap tw-gap-1">
						<span className="tw-text-[10px] tw-px-2 tw-py-0.5 tw-bg-muted tw-rounded-full">استیبل‌کوین</span>
						<span className="tw-text-[10px] tw-px-2 tw-py-0.5 tw-bg-muted tw-rounded-full">ERC-20</span>
						<span className="tw-text-[10px] tw-px-2 tw-py-0.5 tw-bg-muted tw-rounded-full">اکوسیستم ترون</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default UsdtDetails;
