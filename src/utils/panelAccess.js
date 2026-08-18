// قاعدهٔ دسترسی به پنل کاربری (هم‌راستا با cheragh-panel-user):
// حداقل یک اشتراک Active/PreActive، یا حداقل یک اشتراک که قبلاً فعال شده (FirstActiveDate مقدار دارد).
export const hasPanelAccess = (abilities) =>
	Array.isArray(abilities) &&
	abilities.some((a) => {
		const status = a.status || a.Status;
		return status === "Active" || status === "PreActive" || (a.firstActiveDate || a.FirstActiveDate) != null;
	});
