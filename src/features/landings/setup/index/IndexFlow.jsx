import { Link } from "react-router-dom";

const IndexFlow = () => {
	return (
		<>
			<div className="main-content">
				<div className="content-body items-center">
					<div className="card">
						<div className="card-header highlights p-60">
							<div className="bulb-bg">
								<img
									src="/content/images/landings/cheragh-icon.svg"
									alt="Cheragh Logo"
								/>
							</div>
						</div>
						<div className="card-body items-center">
							<div className="card-title text-center">
								<h2>فقط یک قدم تا شروع 🎯</h2>
								<span className="description text-center">برای ایجاد حساب جدید در چراغ، اطلاعات خود را وارد کنید.</span>
							</div>
							<Link
								to={`/landings/setup/register`}
								className="button button-black w-100 disable-select">
								شروع
							</Link>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default IndexFlow;
