import Steps from "./Steps";

const ImageDesign = ({ question, handleNextQuestion, step, totalSteps, setStep, history, setHistory, setQuestionId, topicTitle }) => {
	return (
		<>
			<div className="question-body p-0 flex-1 margin-bottom-70">
				<div className="question-image border-radius-bottom">
					<img
						className="padding-bottom-50"
						src={`/content/images/questions/${question.imageName}`}
						alt="Chart Image"
					/>
				</div>
				<div className="question-title design-d">
					<p>{question.question}</p>
				</div>
			</div>
			<div className="question-footer bg-grid">
				<div className="answers-box-d">
					{question.answers.map((item, index) => (
						<label
							key={index}
							onClick={() => handleNextQuestion(item.nextId, item.answerId)}
							className="answer disable-select">
							<input
								type="radio"
								name="stop-loss"
							/>
							<span className="radio-mark"></span>
							<span>{item.title}</span>
						</label>
					))}
				</div>

				<Steps
					step={step}
					totalSteps={totalSteps}
					setStep={setStep}
					history={history}
					setHistory={setHistory}
					setQuestionId={setQuestionId}
					topicTitle={topicTitle}
				/>
			</div>
		</>
	);
};

export default ImageDesign;
