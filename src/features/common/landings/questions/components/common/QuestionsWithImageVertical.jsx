const QuestionsWithImageVertical = () => {
	return (
		<div className="centered-container">
			<div className="card">
				<div className="card-header highlights">
					<div className="step-number disable-select">
						سؤال ۱ از <span>۵</span>
					</div>
					<h3>به نظر شما این الگو چه نام دارد؟</h3>
					<div className="card-header-image">
						<img
							className="disable-select"
							src="/content/images/questions/buy or sell 111.jpg"
							alt="chart"
						/>
					</div>
				</div>
				<div className="card-body items-center">
					<div className="vertical-answers">
						<div className="answer disable-select">
							<div className="number-div">
								<span>۱</span>
							</div>
							<span>الگوی سر و شانه</span>
						</div>
						<div className="answer disable-select">
							<div className="number-div">
								<span>۲</span>
							</div>
							<span>الگوی مثلث</span>
						</div>
						<div className="answer disable-select">
							<div className="number-div">
								<span>۳</span>
							</div>
							<span>الگوی پرجم</span>
						</div>
						<div className="answer disable-select">
							<div className="number-div">
								<span>۴</span>
							</div>
							<span>الگوی روند معکوس</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default QuestionsWithImageVertical;
