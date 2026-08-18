const QuestionLandingEndingA = ({ imageName, mainTitle, description, buttonText, buttonAction }) => {
	return (
		<div className="main-content bg-gray-radial h-100vh p-0">
			<div className="content-header height-auto p-0">
				<div className="question-management-app">
					<img
						src={`/content/images/questions/${imageName}?v=1.1`}
						alt={mainTitle}
					/>
				</div>
			</div>
			<div className="content-body padding-48 items-center">
				<h1 className="fw-800">{mainTitle}</h1>
				<div className="description">
					<span>{description}</span>
				</div>
				<button
					className="button button-black w-100"
					onClick={buttonAction}>
					{buttonText}
				</button>
			</div>
		</div>
	);
};

export default QuestionLandingEndingA;
