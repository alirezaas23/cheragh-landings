const QuestionLandingStartB = ({ imageName = "", mainTitle = "", description = "", buttonText = "", buttonAction }) => {
	return (
		<div className="main-content">
			<div className="question-start-a">
				<div className="text-and-image">
					<img
						className="disable-select"
						src={`/content/images/questions/${imageName}`}
						alt={mainTitle}
					/>
				</div>
				<h1 className="main-title">{mainTitle}</h1>
				<div className="description">
					<span>{description}</span>
				</div>
				<button
					className="button button-black div-icon w-100 disable-select"
					onClick={buttonAction}>
					<span>{buttonText}</span>
					<img
						src="/content/images/icons/Arrow-Left-White.svg"
						alt="arrow left"
					/>
				</button>
			</div>
		</div>
	);
};

export default QuestionLandingStartB;
