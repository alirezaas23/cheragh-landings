import { Helmet } from "react-helmet-async";
import IndexFlow from "../../../features/landings/liveTrade/index/IndexFlow";

const Index = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | لایو ترید</title>
			</Helmet>
			<IndexFlow />
		</>
	);
};

export default Index;
