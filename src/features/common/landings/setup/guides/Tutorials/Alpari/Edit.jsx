import ZoomableImage from "../../../../../../../components/common/ZoomableImage";

const AlpariEdit = ({ brokerItem }) => {
	return (
		<>
			<div className="text-center">
				<span className="alert alert-blue-light no-outline">کد کابین من کجاست؟</span>
			</div>
			<h3 className="mt-10">پیدا کردن {brokerItem.brokerCodeTitle} خیلی آسونه 💪</h3>
			<span className="description text-center mt-10">با دنبال کردن مراحل زیر به راحتی میتونید {brokerItem.brokerCodeTitle} خودتونو پیدا کنید</span>
			<div className="activation-tutorial-div mt-10">
				<div className="description">
					پس از ثبت‌نام در بروکر آلپاری، بلافاصله ایمیلی برای شما ارسال خواهد شد که محتوای آن مشابه تصویر زیر است. در این ایمیل، کدی تحت عنوان شناسه کاربری برای شما درج شده است.. از قسمت
					مشخص شده شناسه کاربری خود را کپی کنید.
				</div>
				<div className="activation-tutorial-description">
					<ZoomableImage
						src="/content/tutorial/alpari/edit/alpari-1.gif"
						alt="آلپاری - ادیت"
						className="img-mobile"
					/>
				</div>
			</div>
		</>
	);
};

export default AlpariEdit;
