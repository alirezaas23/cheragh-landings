const ResultDialog = ({ dialogState, setDialogState }) => {
	const closeDialog = () => {
		setDialogState("closing");
		setTimeout(() => setDialogState("closed"), 500);
	};

	return (
		<>
			<div
				className={`overlay ${dialogState}`}
				onClick={closeDialog}></div>

			<div className={`design-e-dialog ${dialogState}`}>
				<div className="text">تست به اتمام رسید!</div>
				<img
					src="/content/images/questions/question-result.svg"
					alt="Question Result"
				/>
				<div className="title">عنوان نتیجه</div>
				<div className="description text-center">با چند سؤال ساده، چالشت در معامله و مسیر مناسب تریدت مشخص می‌شه</div>
				<div className="button button-blue-primary no-border w-100">عضویت در کانال</div>
			</div>
		</>
	);
};

export default ResultDialog;
