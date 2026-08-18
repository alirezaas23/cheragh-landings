const QuestionsIconChoices = () => {
	return (
        <div className="centered-container">
            <div className="d-flex flex-column gap-10 justify-center align-center">
                <div className="step-number disable-select">سؤال ۱ از <span>۵</span></div>
                <h3>
                    استایل تصمیم‌گیری تو کدومه؟
                </h3>
            </div>
            <div className="grid grid-3 mt-30">
                <div className="answer-card disable-select item gap-0">
                    <div>
                        ⚡
                    </div>
                    <span>سریع</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        🔎
                    </div>
                    <span>تحلیلی</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        🗣
                    </div>
                    <span>مشورتی</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        😍
                    </div>
                    <span>احساسی</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        🤓
                    </div>
                    <span>مطمئن</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        🤗
                    </div>
                    <span>کم‌ریسک</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        🏃‍♀️
                    </div>
                    <span>دیر‌هنگام</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        📊
                    </div>
                    <span>چارتی</span>
                </div>
                <div className="answer-card disable-select item gap-0">
                    <div>
                        🧐
                    </div>
                    <span>فرصت‌جو</span>
                </div>
            </div>
        </div>
    );
};

export default QuestionsIconChoices;
