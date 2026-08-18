import { useState } from "react";
import { store } from "../../../../../redux/store";
import questionsList from "./Questions.json";
import QuestionsBase from "../../../../common/landings/questions/components/questions/QuestionsBase";
import DesignDEnding from "./DesignDEnding";

const DesignDFlow = () => {
	const [step, setStep] = useState(1);
	const [message, setMessage] = useState("");
	const [noLimit, setNoLimit] = useState(false);
	const [noStopLoss, setNoStopLoss] = useState(false);

	function winInsight(winKey) {
		if (winKey === ">60") return { lvl: "strong", text: "وین‌ریت بالای ۶۰٪ یعنی از نظر تکنیکال احتمالاً ورودها خوبه؛ اگر سود ده نیستی، ریشه معمولاً مدیریت ریسک/دیسیپلینه." };
		if (winKey === "50") return { lvl: "ok", text: "وین‌ریت حدود ۵۰٪ یعنی تکنیکال متوسطه؛ سوددهی بیشتر وابسته به مدیریت سرمایه و R:R می‌شه." };
		if (winKey === "40") return { lvl: "weak", text: "وین‌ریت حدود ۴۰٪ یعنی کیفیت ورودها نیاز به بهتر شدن داره (ستاپ/فیلتر/زمان ورود)." };
		return { lvl: "very_weak", text: "وین‌ریت زیر ۳۰٪ یعنی احتمالاً مشکل اصلی تکنیکال/کیفیت ورود یا overtrade روی ستاپ‌های ضعیفه." };
	}

	const handleFinished = () => {
		const finalAnswers = store.getState().answers.userAnswers.find((item) => item.topicTitle === "LandingD")?.answers || [];

		let score = 0;

		let market, max_sl, hours, risk, exp, cap;

		// win_rate
		let correctWin = 0;
		let totalWin = 0;

		for (let i = 0; i < finalAnswers.length; i++) {
			const question = questionsList.questions.find((q) => q.id === finalAnswers[i].questionId);
			if (!question) continue;

			const answer = question.answers.find((a) => a.id === finalAnswers[i].answerId);
			if (!answer) continue;

			if (answer.score) score += answer.score;

			// win_rate (only image questions)
			if (question.imageName && question.correctAnswerId) {
				totalWin++;
				if (finalAnswers[i].answerId === question.correctAnswerId) {
					correctWin++;
				}
			}

			if (question.stringId === "risk_per_trade") {
				if (answer.key === "no_sl") {
					setNoStopLoss(true);
				}
			} else if (question.stringId === "max_sl") {
				if (answer.key === "no_limit") {
					setNoLimit(true);
				}
			}

			switch (question.stringId) {
				case "market":
					market = answer.key;
					break;
				case "max_sl":
					max_sl = answer.key;
					break;
				case "hours":
					hours = answer.key;
					break;
				case "risk_per_trade":
					risk = answer.key;
					break;
				case "experience":
					exp = answer.key;
					break;
				case "capital":
					cap = answer.key;
					break;
			}
		}

		let winKey = null;
		if (totalWin > 0) {
			const ratio = correctWin / totalWin;

			if (ratio >= 0.6) winKey = ">60";
			else if (ratio >= 0.5) winKey = "50";
			else if (ratio >= 0.4) winKey = "40";
			else winKey = "<30";
		}

		const wr = winInsight(winKey);

		const flags = {
			revengeRisk: max_sl === "5" || max_sl === "7" || hours === "8",

			noStopLoss: risk === "no_sl",
			highRiskSizing: risk === "50",
			lowExperience: exp === "<1" || exp === "2",
			smallAccount: cap === "<500",
			needsLessDecisions: hours === "8",
			weakTechnical: wr.lvl === "very_weak" || wr.lvl === "weak",
		};

		const bucket = questionsList.buckets.find((b) => {
			const [min, max] = b.range;
			return score >= min && score <= max;
		});

		let t = "با جواب‌هات مشخصه مشکل اصلیت فقط تحلیل نیست، بیشتر کنترل بعد از ضرر و قانون‌مند نبودن اجراست. ";

		if (market === "crypto") {
			t += "با توجه به اینکه کریپتو رو انتخاب کردی و نوسانش بالاست، قوانین ریسک برای تو حتی حیاتی‌تر می‌شه. ";
		} else if (market === "forex") {
			t += "با توجه به اینکه فارکس رو انتخاب کردی، اگر قانون توقف و استاپ درست باشه می‌تونی خیلی منظم‌تر نتیجه بگیری. ";
		}

		if (max_sl === "7") t += "وقتی می‌گی محدودیتی برای SL نداری، یعنی بعد از ضرر احتمال افتادن توی چرخه‌ی ترید انتقامی و overtrade خیلی بالاست. ";
		else if (max_sl === "5") t += "وقتی تا ۵ تا SL ادامه می‌دی، یعنی توقف برات سخت می‌شه و همین رفتار حساب رو می‌خوره. ";
		else if (max_sl === "3") t += "سه تا SL پشت سر هم هنوز قابل اصلاحه، ولی بهتره قانون توقف رو سخت‌تر کنی (۲ تا). ";
		else t += "اینکه بعد از ۲ SL متوقف می‌شی، یک رفتار حرفه‌ای برای حفاظت از حسابه. ";

		if (hours === "8") t += "وقتی کل روز پای چارت هستی، تعداد تصمیم‌ها زیاد می‌شه و حتی با تحلیل خوب هم احتمال خطای احساسی بالا می‌ره. ";
		else if (hours === "4") t += "چهار ساعت ترید در روز می‌تونه خوب باشه، به شرط اینکه برنامه و تایم‌فریم مشخص داشته باشی و پراکنده ترید نکنی. ";

		if (flags.lowExperience) t += "با توجه به سابقه‌ات، این لغزش‌ها طبیعی‌ه، اما باید سریع تبدیل به قانون بشه نه عادت بد. ";
		if (flags.smallAccount) t += "و چون سرمایه‌ات پایینه، هر اشتباه در ریسک سریع اثر می‌ذاره و فرصت جبران رو کم می‌کنه. ";

		t += wr.text + " ";

		t +=
			"پیشنهاد من اینه که اول دیسیپلین و کنترل بعد از ضرر رو درست کنی؛ برای همین لایو ترید بهترین گزینه‌ست چون کنار منتور یاد می‌گیری چه زمانی ترید نکنی و قانون توقف (مثلاً بعد از ۲ استاپ‌لاس) رو اجرا کنی. ";

		if (flags.noStopLoss || flags.highRiskSizing || flags.smallAccount || bucket?.key === "high") {
			t += "هم‌زمان «اکسپرت مدیریت سرمایه» لازمته تا ریسک هر معامله، اندازه پوزیشن و جای استاپ‌هات دقیق و ثابت بشه و تریدت از حالت احساسی به حالت قانون‌مند تبدیل بشه. ";
		} else {
			t += "برای پایدارتر شدن نتیجه، «اکسپرت مدیریت سرمایه» کمک می‌کنه ریسک‌ت قانون‌مند بمونه و اشتباهات کوچک تبدیل به فاجعه نشن. ";
		}

		if (flags.weakTechnical) {
			t += "چون وین‌ریتت پایین‌تره، بهتره مدتی توی لایو ترید بیشتر روی ستاپ‌ها و فیلتر ورود تمرکز کنی تا کیفیت ورودها هم بهتر بشه. ";
		}

		if (bucket?.key === "high") {
			t += "خلاصه اینکه الان اولویت تو سود گرفتن نیست؛ اولویت تو اینه که حسابت رو با قانون‌های درست زنده نگه داری تا فرصت سوددهی پایدار داشته باشی.";
		} else if (bucket?.key === "mid") {
			t += "خلاصه اینکه با چند قانون ساده و همراهی منتور، این باگ‌ها سریع جمع می‌شن و مسیرت به سمت سوددهی پایدار می‌ره.";
		} else {
			t += "خلاصه اینکه پایه‌ات خوبه؛ با تداوم و قانون‌مندی، نتیجه‌ات خیلی پایدارتر می‌شه.";
		}

		setMessage(t);
		setStep(2);
	};

	const stepsComponents = [
		<QuestionsBase
			topicTitle="LandingD"
			questionsList={questionsList.questions}
			stepsCount={11}
			questionTemplateName="questionCardFullGrid"
			setStep={setStep}
			handler={handleFinished}
		/>,
		<DesignDEnding
			message={message}
			noStopLoss={noStopLoss}
			noLimit={noLimit}
		/>,
	];

	return <>{stepsComponents[step - 1]}</>;
};

export default DesignDFlow;
