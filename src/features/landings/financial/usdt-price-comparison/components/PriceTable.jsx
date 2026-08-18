import React, { useEffect, useState } from "react";
import { Check } from "lucide-react";

// اطلاعات صرافی‌ها
const exchangeInfo = {
	Wallex: { name: "والکس", url: "https://wallex.ir", icon: "https://wallex.ir/favicon.ico" },
	Tetherland: { name: "تترلند", url: "https://tetherland.com", icon: "https://tetherland.com/favicon.ico" },
	Nobitex: { name: "نوبیتکس", url: "https://nobitex.ir", icon: "https://nobitex.ir/favicon.ico" },
	ArzPlus: { name: "ارزپلاس", url: "https://arzplus.net", icon: "https://arzplus.net/favicon.ico" },
	Bitpin: { name: "بیت‌پین", url: "https://bitpin.ir", icon: "https://bitpin.ir/favicon.ico" },
};

function formatPrice(price) {
	return new Intl.NumberFormat("fa-IR").format(Math.round(price));
}

function PriceCell({ price, change, isBest }) {
	const [flash, setFlash] = useState(null);

	useEffect(() => {
		if (change === "up" || change === "down") {
			setFlash(change);
			const timer = setTimeout(() => setFlash(null), 1000);
			return () => clearTimeout(timer);
		}
	}, [change, price]);

	return (
		<div className="tw-flex tw-items-center tw-gap-1.5">
			<span
				className={`tw-text-sm sm:tw-text-base tw-font-medium tw-transition-colors tw-duration-300 ${
					isBest ? "tw-text-success" : ""
				} ${flash === "up" ? "tw-animate-pulse tw-text-success tw-bg-success/20 tw-px-1 tw-rounded" : ""} ${flash === "down" ? "tw-animate-pulse tw-text-destructive tw-bg-destructive/20 tw-px-1 tw-rounded" : ""}`}>
				{formatPrice(price)}
			</span>
			{isBest && <Check className="tw-h-4 tw-w-4 tw-text-success tw-shrink-0" />}
		</div>
	);
}

const PriceTable = ({ prices }) => {
	if (!prices || prices.length === 0) return null;

	// بهترین قیمت‌ها
	const bestBuyExchange = prices.reduce((best, p) => (p.buyPrice < best.buyPrice ? p : best)).exchange;
	const bestSellExchange = prices.reduce((best, p) => (p.sellPrice > best.sellPrice ? p : best)).exchange;

	return (
		<div className="tw-rounded-lg tw-border tw-bg-card tw-overflow-hidden">
			<div className="tw-overflow-x-auto">
				<table className="tw-min-w-full tw-divide-y tw-divide-gray-200">
					<thead className="tw-bg-gray-50">
						<tr>
							<th className="tw-text-right tw-px-3 tw-py-2">صرافی</th>
							<th className="tw-text-right tw-px-3 tw-py-2">خرید</th>
							<th className="tw-text-right tw-px-3 tw-py-2">فروش</th>
							<th className="ttw-ext-right tw-px-3 tw-py-2 tw-hidden sm:tw-table-cell">اسپرد</th>
							<th className="tw-text-center tw-px-3 tw-py-2">عملیات</th>
						</tr>
					</thead>
					<tbody className="bg-white divide-y divide-gray-200">
						{prices.map((price) => {
							const info = exchangeInfo[price.exchange] || { name: price.exchange, url: "#", icon: "" };
							const spread = price.buyPrice - price.sellPrice;
							const spreadPercent = ((spread / price.sellPrice) * 100).toFixed(2);
							const isBestBuy = price.exchange === bestBuyExchange;
							const isBestSell = price.exchange === bestSellExchange;

							return (
								<tr key={price.exchange}>
									<td className="tw-px-3 tw-py-2 tw-font-medium">
										<div className="tw-flex tw-items-center tw-gap-2">
											{info.icon ? (
												<img
													src={info.icon}
													alt={info.name}
													className="tw-w-5 tw-h-5 tw-rounded-sm tw-object-contain"
													onError={(e) => {
														e.currentTarget.style.display = "tw-none";
													}}
												/>
											) : (
												<span className="tw-w-5 tw-h-5 tw-bg-gray-200 tw-rounded-sm tw-flex tw-items-center tw-justify-center tw-text-xs">💱</span>
											)}
											<span className="tw-text-sm sm:tw-text-base">{info.name}</span>
										</div>
									</td>
									<td className="tw-px-3 tw-py-2">
										<PriceCell
											price={price.buyPrice}
											change={price.buyChange}
											isBest={isBestBuy}
										/>
									</td>
									<td className="tw-px-3 tw-py-2">
										<PriceCell
											price={price.sellPrice}
											change={price.sellChange}
											isBest={isBestSell}
										/>
									</td>
									<td className="tw-px-3 tw-py-2 tw-hidden sm:tw-table-cell">
										<span className="tw-text-sm tw-ext-gray-500 tw-whitespace-nowrap">
											{formatPrice(spread)} ({spreadPercent}%)
										</span>
									</td>
									<td className="px-3 py-2">
										<div className="tw-flex tw-items-center tw-justify-center tw-gap-1">
											<a
												href={info.url}
												target="_blank"
												rel="noopener noreferrer"
												className="tw-h-7 tw-px-2 tw-text-xs tw-bg-green-500 tw-text-white tw-rounded border tw-border-green-600 hover:tw-bg-green-600 tw-flex tw-items-center tw-justify-center">
												خرید
											</a>
											<a
												href={info.url}
												target="_blank"
												rel="noopener noreferrer"
												className="tw-h-7 tw-px-2 tw-text-xs tw-bg-red-500 tw-text-white tw-rounded tw-border tw-border-red-600 hover:tw-bg-red-600 tw-flex tw-items-center tw-justify-center">
												فروش
											</a>
										</div>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default PriceTable;
