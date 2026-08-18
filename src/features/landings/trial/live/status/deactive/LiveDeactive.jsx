const LiveDeactive = ({ errorMessage, showActiveBtn }) => {
	return (
		<div className="tw-flex tw-justify-center tw-items-center tw-h-full tw-p-6">
			<div className="tw-flex tw-justify-center">
				<div
					className="
							tw-w-full tw-max-w-md
							tw-bg-white
							tw-rounded-2xl
							tw-shadow-lg
							tw-border tw-border-gray-100
							tw-p-6 sm:tw-p-8
							tw-flex tw-flex-col tw-gap-6
							tw-text-center
						">
					<div className="tw-flex tw-justify-center">
						<img
							src="/content/images/icons/Reject-Setup.svg"
							alt="Live Trial Disabled"
							width={100}
							height={100}
							className="disable-select"
						/>
					</div>

					<h1 className="tw-text-xl sm:tw-text-2xl tw-font-bold tw-text-gray-900">{errorMessage}</h1>

					<div className="tw-flex tw-gap-2">
						<a
							href="https://t.me/Cheragh_operator"
							target="_blank"
							className="
								tw-text-sm
								tw-inline-flex tw-items-center tw-justify-center
								tw-gap-2
								tw-w-full
								tw-rounded-xl
								tw-bg-gray-900
								tw-text-white
								tw-font-semibold
								tw-py-3
								tw-transition-all
								hover:tw-bg-black
								hover:tw-shadow-md
								active:tw-scale-[0.98]
								disable-select
							">
							ارتباط با پشتیبانی
						</a>
						{showActiveBtn ? (
							<a
								href="https://cheragh.com/user/setup"
								target="_blank"
								className="
								tw-text-sm
								tw-inline-flex tw-items-center tw-justify-center
								tw-gap-2
								tw-w-full
								tw-rounded-xl
								tw-bg-[#d1d4d7]
								tw-text-black
								tw-font-semibold
								tw-py-3
								tw-transition-all
								hover:tw-shadow-md
								active:tw-scale-[0.98]
								disable-select
							">
								فعال‌سازی لایوترید
							</a>
						) : (
							<button
								type="button"
								onClick={() => window.location.reload()}
								className="
								tw-text-sm
								tw-inline-flex tw-items-center tw-justify-center
								tw-gap-2
								tw-w-full
								tw-rounded-xl
								tw-bg-[#d1d4d7]
								tw-text-black
								tw-font-semibold
								tw-py-3
								tw-transition-all
								hover:tw-shadow-md
								active:tw-scale-[0.98]
								disable-select
							">
								بارگذاری مجدد
							</button>
						)}
					</div>

					<span className="tw-text-xs tw-text-gray-400">پشتیبانی پاسخگوی شما در سریع‌ترین زمان خواهد بود</span>
				</div>
			</div>
		</div>
	);
};

export default LiveDeactive;
