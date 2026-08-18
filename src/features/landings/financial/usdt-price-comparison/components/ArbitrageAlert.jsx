import React from "react";
import { TrendingUp, TrendingDown, ArrowLeft, Coins, Wallet } from "lucide-react";

// اطلاعات صرافی‌ها
const exchangeInfo = {
	Wallex: { name: "والکس", url: "https://wallex.ir" },
	Tetherland: { name: "تترلند", url: "https://tetherland.com" },
	Nobitex: { name: "نوبیتکس", url: "https://nobitex.ir" },
	ArzPlus: { name: "ارزپلاس", url: "https://arzplus.net" },
	Bitpin: { name: "بیت‌پین", url: "https://bitpin.ir" },
};

function formatPrice(price) {
	return new Intl.NumberFormat("fa-IR").format(Math.round(price));
}

const ArbitrageAlert = ({ prices }) => {
	if (!prices || prices.length < 2) return null;

	const sortedByBuy = [...prices].sort((a, b) => a.buyPrice - b.buyPrice);
	const sortedBySell = [...prices].sort((a, b) => b.sellPrice - a.sellPrice);

	const bestBuyExchange = sortedByBuy[0];
	const bestSellExchange = sortedBySell[0];

	const profit = bestSellExchange.sellPrice - bestBuyExchange.buyPrice;
	const profitPercent = ((profit / bestBuyExchange.buyPrice) * 100).toFixed(2);

	if (profit <= 0) {
		return (
			<div className="tw-rounded-lg tw-border tw-border-muted tw-bg-muted/30 tw-p-3 tw-flex tw-items-center tw-gap-3">
				<div className="tw-p-2 tw-rounded-full tw-bg-muted">
					<TrendingDown className="tw-h-4 tw-w-4 tw-text-muted-foreground" />
				</div>
				<div>
					<h3 className="tw-font-semibold tw-text-sm">بدون فرصت آربیتراژ</h3>
					<p className="tw-text-xs tw-text-muted-foreground">اختلاف قیمتی سودده وجود ندارد.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="tw-rounded-lg tw-border-2 tw-border-success/40 tw-bg-gradient-to-br tw-from-success/10 tw-via-success/5 tw-to-transparent tw-p-4">
			{/* Header + Profit */}
			<div className="tw-flex tw-items-center tw-justify-between tw-mb-3">
				<div className="tw-flex tw-items-center tw-gap-2">
					<div className="tw-p-1.5 tw-rounded-full tw-bg-success/20">
						<TrendingUp className="tw-h-4 tw-w-4 tw-text-success" />
					</div>
					<h3 className="tw-font-bold tw-text-success">فرصت آربیتراژ!</h3>
				</div>
				<div className="tw-flex tw-items-center tw-gap-2 tw-bg-success/15 tw-border tw-border-success/30 tw-rounded-lg tw-px-3 tw-py-1.5">
					<span className="tw-text-xs tw-text-success/80">سود:</span>
					<span className="tw-font-bold tw-text-lg tw-text-success">{formatPrice(profit)}</span>
					<span className="tw-text-xs tw-text-success">تومان</span>
					<span className="tw-text-xs tw-text-success/70">({profitPercent}%)</span>
				</div>
			</div>

			{/* Flow */}
			<div className="tw-flex tw-items-center tw-gap-2">
				{/* Buy Card */}
				<a
					href={exchangeInfo[bestBuyExchange.exchange]?.url || "#"}
					target="_blank"
					rel="noopener noreferrer"
					className="tw-flex-1 tw-bg-card tw-border tw-border-buy-border tw-rounded-lg tw-p-2.5 tw-text-center tw-hover:bg-buy/10 tw-transition-colors tw-cursor-pointer">
					<div className="tw-flex tw-items-center tw-justify-center tw-gap-1.5 tw-mb-1">
						<Wallet className="tw-h-3.5 tw-w-3.5 tw-text-buy-foreground" />
						<span className="tw-text-xs tw-text-muted-foreground">خرید از</span>
					</div>
					<div className="tw-font-bold tw-text-foreground">{exchangeInfo[bestBuyExchange.exchange]?.name}</div>
					<div className="tw-text-buy-foreground tw-text-sm tw-font-medium">
						{formatPrice(bestBuyExchange.buyPrice)} <span className="tw-text-xs">تومان</span>
					</div>
				</a>

				{/* Arrow */}
				<ArrowLeft className="tw-h-5 tw-w-5 tw-text-success tw-shrink-0" />

				{/* Sell Card */}
				<a
					href={exchangeInfo[bestSellExchange.exchange]?.url || "#"}
					target="_blank"
					rel="noopener noreferrer"
					className="tw-flex-1 tw-bg-card tw-border tw-border-sell-border tw-rounded-lg tw-p-2.5 tw-text-center tw-hover:bg-sell/10 tw-transition-colors tw-cursor-pointer">
					<div className="tw-flex tw-items-center tw-justify-center tw-gap-1.5 tw-mb-1">
						<Coins className="tw-h-3.5 tw-w-3.5 tw-text-sell-foreground" />
						<span className="tw-text-xs tw-text-muted-foreground">فروش در</span>
					</div>
					<div className="tw-font-bold tw-text-foreground">{exchangeInfo[bestSellExchange.exchange]?.name}</div>
					<div className="tw-text-sell-foreground tw-text-sm tw-font-medium">
						{formatPrice(bestSellExchange.sellPrice)} <span className="tw-text-xs">تومان</span>
					</div>
				</a>
			</div>
		</div>
	);
};

export default ArbitrageAlert;
