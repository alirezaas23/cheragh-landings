const TextDesign = ({ question, handleNextQuestion }) => {
	return (
		<>
			<div className="question-body flex-1 padding-10-28 items-center">
				<img
					className="blue-highlight left-top disable-select"
					src="/content/images/Blue-Highlight-Left.svg"
					alt="Blue Highlight"
				/>
				<img
					className="blue-highlight left-bottom disable-select"
					src="/content/images/Blue-Highlight-Left.svg"
					alt="Blue Highlight"
				/>
				<img
					className="blue-highlight right-center disable-select"
					src="/content/images/Blue-Highlight-Right.svg"
					alt="Blue Highlight"
				/>
				<h2 className="question-title">{question.question}</h2>
			</div>
			<div className="question-footer">
				<div className="answers-box-c mt-60 padding-y-12">
					{question.answers.map((item, index) => (
						<div
							onClick={() => handleNextQuestion(item.nextId, item.answerId)}
							key={index}
							className="answer disable-select">
							{item.title}
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export default TextDesign;
