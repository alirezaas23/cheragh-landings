import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import RefreshTimer from "./components/RefreshTimer";
import UsdtContent from "./components/UsdtContent";
import { usePrices } from "../hooks/usePrices";
import TableSkeleton from "./components/TableSkeleton";
import PriceTable from "./components/PriceTable";
import ArbitrageAlert from "./components/ArbitrageAlert";
import UsdtDetails from "./components/UsdtDetails";

const UsdtPriceComparisonFlow = () => {
	const { prices, fetchedAt, isLoading, error, refetch } = usePrices();

	function calculateAveragePrice(prices) {
		if (prices.length === 0) return 0;

		const avgBuy = prices.reduce((sum, p) => sum + p.buyPrice, 0) / prices.length;
		const avgSell = prices.reduce((sum, p) => sum + p.sellPrice, 0) / prices.length;

		return (avgBuy + avgSell) / 2;
	}

	const averagePrice = calculateAveragePrice(prices);

	return (
		<div
			className="tw-min-h-screen tw-bg-background"
			dir="rtl">
			<div className="tw-mx-auto tw-py-8 tw-px-4 tw-space-y-6">
				<Link
					to="/landings/financial"
					className="tw-inline-flex tw-items-center tw-gap-1 tw-text-sm tw-text-muted-foreground hover:tw-text-foreground tw-transition-colors">
					<ArrowLeft className="tw-h-4 tw-w-4" />
					بازگشت
				</Link>

				<div className="tw-text-center tw-space-y-2">
					<h1 className="tw-text-3xl tw-font-semibold">مقایسه قیمت USDT</h1>
					<p className="tw-text-muted-foreground">قیمت لحظه‌ای تتر در صرافی‌های ایرانی</p>
				</div>

				<RefreshTimer
					isLoading={isLoading}
					onRefresh={refetch}
					lastUpdate={fetchedAt}
					averagePrice={averagePrice}
				/>

				<div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-3 tw-gap-6">
					<div className="lg:tw-col-span-2">
						{isLoading && prices.length === 0 ? <TableSkeleton /> : <PriceTable prices={prices} />}

						{prices.length >= 2 && (
							<div className="tw-mt-6">
								<ArbitrageAlert prices={prices} />
							</div>
						)}

						<UsdtContent />
					</div>

					<div className="tw-hidden lg:tw-block">
						<UsdtDetails averagePrice={averagePrice} />
					</div>
				</div>

				<div className="tw-text-center tw-text-sm tw-text-muted-foreground tw-pt-4 tw-border-t">
					<p>قیمت‌ها هر ۳۰ ثانیه بروزرسانی می‌شوند</p>
					<p className="tw-mt-1">توجه: قیمت‌های نمایش داده شده صرفاً جهت اطلاع‌ رسانی است</p>
				</div>
			</div>
		</div>
	);
};

export default UsdtPriceComparisonFlow;
