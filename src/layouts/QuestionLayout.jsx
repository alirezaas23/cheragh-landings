import { HelmetProvider, Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";

const QuestionLayout = () => {
	return (
		<>
			<Helmet>
				<link
					rel="stylesheet"
					href="/content/css/question-landings.css?v=1.5.4"
				/>
			</Helmet>
			<Toaster
				position="top-right"
				toastOptions={{ duration: 4000 }}
			/>
			{/* <div className="main-container">
				
			</div> */}
			<Outlet />
		</>
	);
};

export default QuestionLayout;
