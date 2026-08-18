import { Helmet } from "react-helmet-async";
import IndexFlow from "../../../features/landings/test-technical/index/IndexFlow";

const Index = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | تست تکنیکال</title>
			</Helmet>
			<IndexFlow />
		</>
	);
};

export default Index;
