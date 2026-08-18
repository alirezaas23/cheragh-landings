const QuestionLandingStartC = ({ imageName, mainTitle, description, buttonText, buttonAction }) => {
	return (
		<>
			<div className="main-content h-100vh p-0">
				<div className="content-header height-auto bg-yellow p-0">
					<div className="question-user-manager">
						<img
							src={`/content/images/questions/${imageName}?v=1.1`}
							alt={mainTitle}
						/>
					</div>
				</div>
				<div className="content-body bg-white padding-48 items-center">
					<h1 className="fw-800">{mainTitle}</h1>
					<div className="description text-center mw-80">
						<span>{description}</span>
					</div>
					<button
						className="button button-black w-100 mw-70"
						onClick={buttonAction}>
						{buttonText}
					</button>
				</div>
			</div>
		</>
	);
};

export default QuestionLandingStartC;
