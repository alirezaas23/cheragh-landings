import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const IndexFlow = () => {
	const imagesNames = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"];
	const expertFeatures = [
		"مدیریت سرمایه و ریسک به‌صورت پیشرفته",
		"بستن پوزیشن به‌صورت درصدی و سریع",
		"امکان Risk Free و Break Even با یک فرمان",
		"نمایش دقیق سشن‌های اصلی بازار فارکس",
		"نمایش شمارش معکوس بسته شدن کندل",
		"ابزار Smart Money برای تحلیل حرفه‌ای",
	];

	return (
		<div className="main-content">
			<div className="content-body items-center">
				<div className="card">
					<div className="card-header bg-black p-0">
						<Swiper
							className="w-100 border-radius-top-24"
							modules={[Pagination, Navigation, Autoplay]}
							loop={true}
							dir="rtl"
							pagination={{ clickable: true }}
							slidesPerView={1}
							autoplay={{ delay: 2500, disableOnInteraction: false }}
							autoHeight={false}>
							{imagesNames.map((item, index) => (
								<SwiperSlide key={index}>
									<img
										alt={`Slider ${index + 1}`}
										src={`/content/images/landings/expert/${item}?v=1.1`}
										className="w-100 h-auto"
									/>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
					<div
						className="card-body items-center"
						style={{ paddingTop: "0" }}>
						<div className="expert-description">
							<h2 className="text-center mt-10">امکانات اکسپرت:</h2>
							<ul>
								{expertFeatures.map((item, index) => (
									<li key={index}>{item}</li>
								))}
							</ul>
						</div>
						<Link
							to="/expert/register"
							className="button button-black w-100 disable-select"
							style={{ fontSize: "14px" }}>
							شروع فعال‌سازی
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default IndexFlow;
