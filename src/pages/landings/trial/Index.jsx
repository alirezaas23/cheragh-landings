import { Helmet } from "react-helmet-async";
import IndexFlow from "../../../features/landings/trial/index/IndexFlow";

const Index = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | دریافت لینک پخش زنده در تلگرام</title>
			</Helmet>
			<IndexFlow />
		</>
	);
};

export default Index;
