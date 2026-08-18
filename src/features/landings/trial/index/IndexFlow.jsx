const IndexFlow = () => {
	return (
		<div className="tw-flex tw-justify-center tw-items-center tw-h-full">
			<div className="tw-flex tw-justify-center tw-p-4">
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
							src="/content/images/icons/telegram.png"
							alt="Telegram"
							width={100}
							height={100}
							className="disable-select"
						/>
					</div>

					<h1 className="tw-text-xl sm:tw-text-2xl tw-font-bold tw-text-gray-900">دریافت لینک پخش زنده در تلگرام</h1>

					<>
						<p className="tw-text-sm tw-text-gray-600 tw-leading-relaxed">لطفاً روی دکمه زیر بزنید و ربات را استارت کنید تا لینک «پخش زنده» برایتان تلگرام شود.</p>
						<a
							href="https://t.me/cheragh_trial_bot"
							target="_blank"
							className="button tw-bg-[#3d81f6] tw-text-white  no-border tw-w-full disable-select tw-font-semibold tw-flex tw-gap-2 tw-shadow-lg hover:tw-shadow-xl tw-transition">
							<img
								src="/content/images/icons/telegram-blacklines.svg"
								style={{ filter: "brightness(100)" }}
								alt="Telegram Icon"
							/>
							اتصال به تلگرام
						</a>
					</>
				</div>
			</div>
		</div>
	);
};

export default IndexFlow;
