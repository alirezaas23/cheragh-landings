const ImageDesign = ({ question }) => {
	return (
		<div className="question-body flex-1 p-0 overflow-hidden items-center mt-10">
			<div className="question-image border-radius-0">
				<img
					src={`/content/images/questions/${question.imageName}`}
					alt="Chart Image"
				/>
			</div>
			<div className="question-title padding-10-24 fw-semibold">
				<p className="text-black fs-20">{question.question}</p>
			</div>
		</div>
	);
};

export default ImageDesign;
