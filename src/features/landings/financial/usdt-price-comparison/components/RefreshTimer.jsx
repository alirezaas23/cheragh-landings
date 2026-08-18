import { RefreshCw, Clock, TrendingUp } from "lucide-react";

function formatDateTime(isoString) {
	if (!isoString) return "-";

	const date = new Date(isoString);
	const time = date.toLocaleTimeString("fa-IR", {
		hour: "2-digit",
		minute: "2-digit",
	});
	const dateStr = date.toLocaleDateString("fa-IR", {
		day: "numeric",
		month: "long",
	});

	return `${dateStr} - ${time}`;
}

function formatPrice(price) {
	return new Intl.NumberFormat("fa-IR").format(Math.round(price));
}

const RefreshTimer = ({ isLoading, onRefresh, lastUpdate, averagePrice }) => {
	return (
		<div className="tw-rounded-xl tw-border tw-bg-card tw-overflow-hidden">
			{/* Mobile Layout */}
			<div className="sm:tw-hidden">
				<div className="tw-grid tw-grid-cols-2 tw-divide-x tw-divide-x-reverse">
					{/* آخرین بروزرسانی */}
					<div className="tw-p-3 tw-text-center">
						<div className="tw-flex tw-items-center tw-justify-center tw-gap-1.5 tw-mb-1">
							<Clock className="tw-h-3.5 tw-w-3.5 tw-text-muted-foreground" />
							<span className="tw-text-xs tw-text-muted-foreground">آخرین بروزرسانی</span>
						</div>
						<div className="tw-font-bold tw-text-sm">{formatDateTime(lastUpdate)}</div>
					</div>

					{/* میانگین قیمت */}
					{averagePrice !== undefined && averagePrice > 0 && (
						<div className="tw-p-3 tw-text-center tw-bg-success/5">
							<div className="tw-flex tw-items-center tw-justify-center tw-gap-1.5 tw-mb-1">
								<TrendingUp className="tw-h-3.5 w-3.5 tw-text-success" />
								<span className="tw-text-xs tw-text-muted-foreground">میانگین قیمت</span>
							</div>
							<div className="tw-font-bold tw-text-base tw-text-success">
								{formatPrice(averagePrice)}
								<span className="tw-text-xs tw-font-normal tw-text-muted-foreground mr-1">تومان</span>
							</div>
						</div>
					)}
				</div>

				{/* دکمه بروزرسانی موبایل */}
				<button
					onClick={onRefresh}
					disabled={isLoading}
					className="tw-inline-flex tw-items-center tw-justify-center tw-whitespace-nowrap tw-text-sm tw-font-medium tw-ring-offset-background tw-transition-colors focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-ring focus-visible:tw-ring-offset-2 disabled:tw-pointer-events-none disabled:tw-opacity-50 [&_svg]:tw-pointer-events-none [&_svg]:tw-size-4 [&_svg]:tw-shrink-0 tw-border-input tw-bg-background hover:tw-bg-accent hover:tw-text-accent-foreground tw-px-3 tw-w-full tw-rounded-none tw-border-t tw-gap-2 tw-h-10"
					style={{ boxShadow: "0 0 0 1px rgb(226, 232, 240)" }}>
					<RefreshCw className={`tw-h-4 w-4 ${isLoading ? "tw-animate-spin" : ""}`} />
					بروزرسانی
				</button>
			</div>

			{/* Desktop Layout */}
			<div className="tw-hidden sm:tw-flex tw-items-center tw-justify-between tw-p-4">
				<div className="tw-flex tw-items-center tw-gap-6">
					{/* آخرین بروزرسانی */}
					<div className="tw-flex tw-items-center tw-gap-2">
						<div className="tw-p-2 tw-rounded-lg tw-bg-muted">
							<Clock className="tw-h-4 tw-w-4 tw-text-muted-foreground" />
						</div>
						<div>
							<div className="tw-text-xs tw-text-muted-foreground">آخرین بروزرسانی</div>
							<div className="tw-font-semibold">{formatDateTime(lastUpdate)}</div>
						</div>
					</div>

					{/* Divider */}
					{averagePrice !== undefined && averagePrice > 0 && <div className="tw-h-10 tw-w-px tw-bg-border" />}

					{/* میانگین قیمت */}
					{averagePrice !== undefined && averagePrice > 0 && (
						<div className="tw-flex tw-items-center tw-gap-2">
							<div className="tw-p-2 tw-rounded-lg tw-bg-success/10">
								<TrendingUp className="tw-h-4 tw-w-4 tw-text-success" />
							</div>
							<div>
								<div className="tw-text-xs tw-text-muted-foreground">میانگین قیمت</div>
								<div className="tw-font-bold tw-text-lg tw-text-success">
									{formatPrice(averagePrice)}
									<span className="tw-text-sm tw-font-normal tw-text-muted-foreground tw-mr-1">تومان</span>
								</div>
							</div>
						</div>
					)}
				</div>

				<button
					onClick={onRefresh}
					disabled={isLoading}
					className="tw-inline-flex tw-items-center tw-justify-center tw-whitespace-nowrap tw-text-sm tw-font-medium tw-ring-offset-background tw-transition-colors focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-ring focus-visible:tw-ring-offset-2 disabled:tw-pointer-events-none disabled:tw-opacity-50 [&_svg]:tw-pointer-events-none [&_svg]:tw-size-4 [&_svg]:tw-shrink-0 tw-bg-background hover:tw-bg-accent hover:tw-text-accent-foreground tw-h-9 tw-rounded-md tw-px-3 tw-gap-2"
					style={{ boxShadow: "0 0 0 1px rgb(226, 232, 240)" }}>
					<RefreshCw className={`tw-h-4 w-4 ${isLoading ? "tw-animate-spin" : ""}`} />
					بروزرسانی
				</button>
			</div>
		</div>
	);
};

export default RefreshTimer;
