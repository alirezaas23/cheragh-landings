import { Helmet } from "react-helmet-async";
import UsdtPriceComparisonFlow from "../../../features/landings/financial/usdt-price-comparison/UsdtPriceComparisonFlow";

const UsdtPriceComparison = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | قیمت لحظه ای USDT</title>
			</Helmet>
			<UsdtPriceComparisonFlow />
		</>
	);
};

export default UsdtPriceComparison;
