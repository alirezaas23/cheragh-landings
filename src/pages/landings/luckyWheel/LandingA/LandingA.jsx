import { useState, useRef, useEffect } from "react";

const LandingA = () => {
	const [isSpinning, setIsSpinning] = useState(false);
	const spinnerRef = useRef(null);

	const prizes = ["۱۰۰,۰۰۰ تومان", "شارژ همراه اول", "شارژ ایرانسل", "شارژ رایتل", "۱,۰۰۰,۰۰۰ تومان", "جایزه ویژه", "۵۰۰,۰۰۰ تومان", "۲۰۰,۰۰۰ تومان"];

	const numPrizes = prizes.length;
	const sliceAngle = 360 / numPrizes;
	const radius = 180;
	const textRadius = radius * 0.65;
	const pointerAngle = 270;

	const slices = prizes.map((prize, i) => {
		const startAngle = i * sliceAngle;
		const endAngle = (i + 1) * sliceAngle;
		const midAngle = startAngle + sliceAngle / 2;

		const rad = Math.PI / 180;
		const x1 = 200 + radius * Math.cos(startAngle * rad);
		const y1 = 200 + radius * Math.sin(startAngle * rad);
		const x2 = 200 + radius * Math.cos(endAngle * rad);
		const y2 = 200 + radius * Math.sin(endAngle * rad);

		const largeArc = sliceAngle > 180 ? 1 : 0;
		const pathD = `M200,200 L${x1},${y1} A${radius},${radius} 0 ${largeArc},1 ${x2},${y2} Z`;

		const tx = 200 + textRadius * Math.cos(midAngle * rad);
		const ty = 200 + textRadius * Math.sin(midAngle * rad);

		const baseColors = [
			"#FF3B30",
			"#FF9500",
			"#FFCC00",
			"#34C759",
			"#00C7BE",
			"#007AFF",
			"#5856D6",
			"#AF52DE",
		];

		const color = baseColors[i % baseColors.length];

		const lightenColor = (hex, percent) => {
			const num = parseInt(hex.replace("#", ""), 16),
				amt = Math.round(2.55 * percent),
				R = (num >> 16) + amt,
				G = ((num >> 8) & 0x00ff) + amt,
				B = (num & 0x0000ff) + amt;
			return "#" + (0x1000000 + (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 + (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 + (B < 255 ? (B < 1 ? 0 : B) : 255)).toString(16).slice(1);
		};

		return (
			<g key={i}>
				<defs>
					<linearGradient
						id={`grad${i}`}
						x1="0%"
						y1="0%"
						x2="100%"
						y2="100%">
						<stop
							offset="0%"
							stopColor={color}
						/>
						<stop
							offset="50%"
							stopColor={lightenColor(color, 30)}
						/>
						<stop
							offset="100%"
							stopColor={color}
						/>
					</linearGradient>
				</defs>

				<path
					d={pathD}
					fill={`url(#grad${i})`}
				/>

				<text
					x={tx}
					y={ty}
					textAnchor="middle"
					dominantBaseline="middle"
					fill="black"
					fontSize="14"
					fontWeight="bold"
					transform={`rotate(${midAngle}, ${tx}, ${ty})`}>
					<tspan>{prize}</tspan>
				</text>
			</g>
		);
	});

	const spin = () => {
		if (isSpinning || !spinnerRef.current) return;

		setIsSpinning(true);

		const fullSpins = 5 + Math.floor(Math.random() * 5);
		const winnerIndex = Math.floor(Math.random() * numPrizes);
		const midAngle = winnerIndex * sliceAngle + sliceAngle / 2;

		const targetAngle = (pointerAngle - midAngle + 360) % 360;
		const totalRotation = fullSpins * 360 + targetAngle;

		spinnerRef.current.style.transition = "transform 5s ease-out";
		spinnerRef.current.style.transform = `rotate(${totalRotation}deg)`;

		const handleEnd = () => {
			alert(`تبریک! شما برنده شدید: ${prizes[winnerIndex]}`);

			if (spinnerRef.current) {
				spinnerRef.current.style.transition = "none";
				spinnerRef.current.style.transform = `rotate(${targetAngle}deg)`;
			}

			setIsSpinning(false);
		};

		spinnerRef.current.addEventListener("transitionend", handleEnd, { once: true });
	};

	useEffect(() => {
		return () => {
			if (spinnerRef.current) {
				spinnerRef.current.removeEventListener("transitionend", () => {});
			}
		};
	}, []);

	return (
		<div
			className="lucky-wheel-main-content"
			onClick={spin}>
			<div>
				<h2 className="mb-20">هر کد ملی، یک فرصت چرخش!</h2>
				<svg
					width="400"
					height="400"
					viewBox="0 0 400 400">
					<g
						ref={spinnerRef}
						style={{ transformOrigin: "200px 200px" }}>
						{slices}
					</g>

					<circle
						cx="200"
						cy="200"
						r="50"
						fill="#f0f0f0"
					/>
					<text
						x="200"
						y="200"
						textAnchor="middle"
						dominantBaseline="middle"
						fill="#333"
						fontSize="16"
						fontWeight="bold">
						گردونه صراف
					</text>

					<polygon
						points="195,20 200,5 205,20"
						fill="red"
					/>
				</svg>
			</div>
		</div>
	);
};

export default LandingA;
