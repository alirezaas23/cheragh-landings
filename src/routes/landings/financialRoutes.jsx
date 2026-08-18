import FinancialLayout from "../../layouts/FinancialLayout";
import { FinancialIndex, UsdtPriceComparison } from "../../pages/index";

export const financialRoutes = {
	path: "financial",
	element: <FinancialLayout />,
	children: [
		{
			path: "",
			element: <FinancialIndex />,
		},
		{
			path: "usdt-price-comparison",
			element: <UsdtPriceComparison />,
		},
	],
};
