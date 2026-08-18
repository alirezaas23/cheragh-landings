import Steps from "./Steps";

const TextDesign = ({ question, handleNextQuestion, step, totalSteps, setStep, history, setHistory, setQuestionId, topicTitle }) => {
	return (
		<>
			<div className="question-body flex-1 items-center bg-grid">
				<div className="question-title">
					<p>{question.question}</p>
				</div>
			</div>
			<div className="question-footer design-d">
				<div className="answers-box-d">
					{question.answers.map((item, index) => (
						<label
							onClick={() => handleNextQuestion(item.nextId, item.answerId)}
							key={index}
							className="answer disable-select">
							<input
								type="radio"
								name="stop-loss"
                                disabled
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

export default TextDesign;
