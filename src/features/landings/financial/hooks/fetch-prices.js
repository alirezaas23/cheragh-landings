async function fetchFromProxy(url) {
	const myWorkerUrl = "https://my-price-proxy.alirezaasgari683.workers.dev";

	const response = await fetch(`${myWorkerUrl}?url=${encodeURIComponent(url)}`);

	if (!response.ok) throw new Error(`Worker Error: ${response.status}`);

	return await response.json();
}
async function fetchWallexPrice() {
	try {
		const data = await fetchFromProxy("https://api.wallex.ir/v1/markets");

		const usdtMarket = data.result?.symbols?.USDTTMN;
		if (!usdtMarket) return null;

		return {
			exchange: "wallex",
			buyPrice: parseFloat(usdtMarket.stats.askPrice),
			sellPrice: parseFloat(usdtMarket.stats.bidPrice),
			timestamp: new Date().toISOString(),
		};
	} catch (error) {
		console.error("Wallex failure:", error);
		return null;
	}
}

async function fetchTetherLandPrice() {
	try {
		const data = await fetchFromProxy("https://api.tetherland.com/currencies");
		const usdtData = data.data?.currencies?.USDT;
		if (!usdtData) return null;

		return {
			exchange: "tetherland",
			buyPrice: parseFloat(usdtData.buy_price),
			sellPrice: parseFloat(usdtData.sell_price),
			timestamp: new Date().toISOString(),
		};
	} catch (error) {
		console.error("TetherLand failure:", error);
		return null;
	}
}

async function fetchNobitexPrice() {
	try {
		const data = await fetchFromProxy("https://apiv2.nobitex.ir/v3/orderbook/USDTIRT");
		if (data.status !== "ok" || !data.asks || !data.bids) return null;

		const buyPrice = parseFloat(data.asks[0][0]) / 10;
		const sellPrice = parseFloat(data.bids[0][0]) / 10;

		return { exchange: "nobitex", buyPrice, sellPrice, timestamp: new Date().toISOString() };
	} catch (error) {
		console.error("Nobitex failure:", error);
		return null;
	}
}

async function fetchArzplusPrice() {
	try {
		const data = await fetchFromProxy("https://api.arzplus.net/api/v1/market/depth/USDTIRT");
		if (!data.asks || !data.bids || data.asks.length === 0 || data.bids.length === 0) return null;

		return {
			exchange: "arzplus",
			buyPrice: parseFloat(data.asks[0].price),
			sellPrice: parseFloat(data.bids[0].price),
			timestamp: new Date().toISOString(),
		};
	} catch (error) {
		console.error("Arzplus failure:", error);
		return null;
	}
}

async function fetchBitpinPrice() {
	try {
		const data = await fetchFromProxy("https://api.bitpin.org/v1/mkt/markets/");
		const usdtMarket = data.results?.find((m) => m.code === "USDT_IRT");
		if (!usdtMarket) return null;

		const basePrice = parseFloat(usdtMarket.price);
		const otcBuyPercent = parseFloat(usdtMarket.otc_buy_percent || "0");
		const otcSellPercent = parseFloat(usdtMarket.otc_sell_percent || "0");

		const buyPrice = otcBuyPercent ? Math.round(basePrice * (1 + otcBuyPercent / 100)) : basePrice;
		const sellPrice = otcSellPercent ? Math.round(basePrice * (1 - otcSellPercent / 100)) : basePrice;

		return { exchange: "bitpin", buyPrice, sellPrice, timestamp: new Date().toISOString() };
	} catch (error) {
		console.error("Bitpin failure:", error);
		return null;
	}
}

export { fetchWallexPrice, fetchTetherLandPrice, fetchNobitexPrice, fetchArzplusPrice, fetchBitpinPrice };
