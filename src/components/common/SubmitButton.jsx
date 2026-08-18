const SubmitButton = ({ buttonClassName, imageAddress, imagePosition = "after", label, loader = false, loading = false }) => {
	const hasImage = Boolean(imageAddress);
	const hasLabel = Boolean(label);

	return (
		<button
			type="submit"
			disabled={loader || loading ? "disabled" : ""}
			className={`button ${buttonClassName} ${hasImage ? "div-icon" : ""}`}>
			{hasImage && imagePosition === "before" && !loader && (
				<img
					src={`/content/images/icons/${imageAddress}`}
					alt="arrow left"
				/>
			)}
			{hasLabel && <span>{label}</span>}
			{loader && <span className="loader"></span>}
			{hasImage && imagePosition && !loader && (
				<img
					src={`/content/images/icons/${imageAddress}`}
					alt="arrow left"
				/>
			)}
		</button>
	);
};

export default SubmitButton;
