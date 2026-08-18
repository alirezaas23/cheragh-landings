export const convertNumbersToPersian = (input) => {
	if (input === null || input === undefined) return "";

	const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

	const convertedNumber = input.toString().replace(/\d/g, (digit) => persianDigits[digit]);
	return convertedNumber;
};
