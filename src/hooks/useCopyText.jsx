import { useState } from "react";

const useCopyText = (text, delay = 2000) => {
	const [copied, setCopied] = useState(false);

	const handleCopyText = async () => {
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			setTimeout(() => setCopied(false), delay);
		} catch {
			alert("عملیات کپی با خطا مواجه شد.");
		}
	};

	return { copied, handleCopyText };
};

export default useCopyText;
