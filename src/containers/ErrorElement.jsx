const ErrorElement = () => {
	return (
		<div className="main-content">
			<div className="content-body">
				<div className="content-404">
					<img
						src="/content/images/icons/404.svg"
						alt="404 Error"
						style={{ height: "auto" }}
					/>
					<h1 className="title">چراغ این مسیر سوخته!</h1>
					<p className="description">متاسفانه چراغ مسیر درخواستی شما را پیدا نمی کند، ممکن است صفحه مورد نطر جابه جا شده باشد لطفا برای یافتن آن با کارشناسان چراغ در ارتباط باشید.</p>
				</div>
			</div>
		</div>
	);
};

export default ErrorElement;
