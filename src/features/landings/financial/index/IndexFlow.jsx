import { Link } from "react-router-dom";
import { DollarSign, Calendar } from "lucide-react";

const IndexFlow = () => {
	return (
		<div
			className="tw-min-h-screen tw-bg-background"
			dir="rtl">
			<div className="tw-container tw-max-w-4xl tw-mx-auto tw-py-12 tw-px-4 tw-space-y-8">
				<div className="tw-text-center tw-space-y-2">
					<h1 className="tw-text-3xl tw-font-semibold">داشبورد</h1>
					<p className="tw-text-muted-foreground">ابزارهای مالی و اقتصادی</p>
				</div>

				<div className="tw-grid ">
					<Link
						to="/landings/financial/usdt-price-comparison"
						className="tw-group tw-rounded-xl tw-border tw-bg-card tw-p-6 tw-space-y-3 hover:tw-border-primary/40 hover:tw-shadow-md tw-transition-all">
						<div className="tw-flex tw-items-center tw-gap-3">
							<div className="tw-rounded-lg tw-bg-gray-200 tw-p-2.5">
								<DollarSign className="tw-h-6 tw-w-6 tw-text-primary" />
							</div>
							<h2 className="tw-text-lg tw-font-semibold group-hover:tw-text-primary tw-transition-colors">مقایسه قیمت USDT</h2>
						</div>
						<p className="tw-text-sm tw-text-muted-foreground tw-leading-relaxed">قیمت لحظه‌ای تتر در صرافی‌های ایرانی با نمایش فرصت آربیتراژ</p>
					</Link>

					{/* <Link
						to="/weekly-economic-calendar"
						className="tw-group tw-rounded-xl tw-border tw-bg-card tw-p-6 tw-space-y-3 hover:tw-border-primary/40 hover:tw-shadow-md tw-transition-all">
						<div className="tw-flex tw-items-center tw-gap-3">
							<div className="tw-rounded-lg tw-bg-gray-200 tw-p-2.5">
								<Calendar className="tw-h-6 tw-w-6 tw-text-primary" />
							</div>
							<h2 className="tw-text-lg tw-font-semibold group-hover:tw-text-primary tw-transition-colors">تقویم اقتصادی هفتگی</h2>
						</div>
						<p className="tw-text-sm tw-text-muted-foreground tw-leading-relaxed">رویدادهای مهم اقتصادی هفته جاری از ForexFactory</p>
					</Link> */}
				</div>
			</div>
		</div>
	);
};

export default IndexFlow;
