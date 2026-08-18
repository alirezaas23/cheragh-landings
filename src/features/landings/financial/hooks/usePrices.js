import { useState, useEffect, useCallback, useRef } from "react";
// import * as signalR from "@microsoft/signalr";
import { marketService } from "../../../../services/marketService";

const exchangeNames = {
	wallex: "والکس",
	tetherland: "تترلند",
	nobitex: "نوبیتکس",
	arzplus: "ارزپلاس",
	bitpin: "بیت‌پین",
};

function calculateArbitrage(prices) {
	if (prices.length < 2) return null;

	const sortedByBuy = [...prices].sort((a, b) => a.buyPrice - b.buyPrice);
	const sortedBySell = [...prices].sort((a, b) => b.sellPrice - a.sellPrice);

	const bestBuyExchange = sortedByBuy[0];
	const bestSellExchange = sortedBySell[0];

	const profit = bestSellExchange.sellPrice - bestBuyExchange.buyPrice;

	if (profit <= 0) return null;

	return {
		profit,
		profitPercent: ((profit / bestBuyExchange.buyPrice) * 100).toFixed(2),
		buyExchange: exchangeNames[bestBuyExchange.exchange] || bestBuyExchange.exchange,
		sellExchange: exchangeNames[bestSellExchange.exchange] || bestSellExchange.exchange,
	};
}

export function usePrices() {
	const [prices, setPrices] = useState([]);
	const [fetchedAt, setFetchedAt] = useState("");
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	const previousPricesRef = useRef(new Map());
	const connectionRef = useRef(null);

	const applyPricesWithChanges = useCallback((newPrices) => {
		const prevPrices = previousPricesRef.current;

		const pricesWithChanges = newPrices.map((p) => {
			const prev = prevPrices.get(p.exchange);

			let buyChange = "same";
			let sellChange = "same";

			if (prev) {
				if (p.buyPrice > prev.buyPrice) buyChange = "up";
				else if (p.buyPrice < prev.buyPrice) buyChange = "down";

				if (p.sellPrice > prev.sellPrice) sellChange = "up";
				else if (p.sellPrice < prev.sellPrice) sellChange = "down";
			}

			return { ...p, buyChange, sellChange };
		});

		const newPrev = new Map();

		pricesWithChanges.forEach((p) => {
			newPrev.set(p.exchange, {
				buyPrice: p.buyPrice,
				sellPrice: p.sellPrice,
			});
		});

		previousPricesRef.current = newPrev;

		setPrices(pricesWithChanges);
		setFetchedAt(new Date().toISOString());
		setIsLoading(false);
	}, []);

	useEffect(() => {
		const start = async () => {
			try {
				const response = await marketService.getUsdtPrices();
				const data = response.data || [];

				applyPricesWithChanges(data);

				// const connection = new signalR.HubConnectionBuilder().withUrl("http://localhost:5031/priceHub").withAutomaticReconnect().build();

				// connectionRef.current = connection;

				// connection.on("pricesUpdated", (serverPrices) => {
				// 	console.log("Prices received:", serverPrices);

				// 	applyPricesWithChanges(serverPrices);
				// });

				// connection
				// 	.start()
				// 	.then(() => {
				// 		console.log("SignalR Connected");
				// 		setIsLoading(false);
				// 	})
				// 	.catch((err) => {
				// 		console.error("SignalR Error:", err);
				// 		setError("خطا در اتصال به سرور");
				// 		setIsLoading(false);
				// 	});
			} catch (error) {
				console.log(error);
			} finally {
				setIsLoading(false);
			}
		};

		start();

		return () => {
			connectionRef.current?.stop();
		};
	}, [applyPricesWithChanges]);

	const arbitrage = calculateArbitrage(prices);

	return {
		prices,
		fetchedAt,
		isLoading,
		error,
		arbitrage,
	};
}
