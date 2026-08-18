import DesignA from "./designA/DesignA";
import DesignC from "./designC/DesignC";
import { useParams } from "react-router-dom";

const TypeDesignFlow = ({ baseUrl, landingName, currentStep, totalSteps }) => {
	const { type } = useParams();

	const setupsList = [
		{
			text: "فارکس لایو+اکسپرت مدیریت سرمایه+کانال سیگنال",
			title: "خدمات FOREX",
			imageName: "icon-live-forex.svg",
			value: "forex",
			abilityType: "ForexLive",
			description: "هرآنچه در دنیای فارکس نیاز دارید",
		},
		{
			text: "لایوترید کریپتو+کانال VIP کریپتو",
			title: "خدمات Crypto",
			imageName: "icon-live-crypto.svg",
			value: "crypto",
			abilityType: "CryptoLive",
			description: "همه چیز راجع به ارزهای دیجیتال",
		},
	];

	if (landingName === "A") {
		return (
			<DesignA
				baseUrl={baseUrl}
				type={type}
				setups={setupsList}
				currentStep={currentStep}
				totalSteps={totalSteps}
			/>
		);
	} else if (landingName === "C") {
		return (
			<DesignC
				baseUrl={baseUrl}
				type={type}
				setups={setupsList}
				currentStep={currentStep}
				totalSteps={totalSteps}
			/>
		);
	}
};

export default TypeDesignFlow;
