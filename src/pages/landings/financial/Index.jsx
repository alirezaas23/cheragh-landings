import { Helmet } from "react-helmet-async";
import IndexFlow from "../../../features/landings/financial/index/IndexFlow";

const Index = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | ابزارهای مالی و اقتصادی</title>
			</Helmet>
			<IndexFlow />
		</>
	);
};

export default Index;
