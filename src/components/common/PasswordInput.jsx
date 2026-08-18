import { useState } from "react";

const PasswordInput = ({ field, form, placeholder }) => {
	const [showPassword, setShowPassword] = useState(false);

	const error = form.errors[field.name];
	const touched = form.touched[field.name];
	const hasError = touched && error;

	return (
		<div className="form-control">
			<div className="form-icon">
				<img
					src="/content/images/icons/lock-icon.svg"
					alt="password"></img>
				<img
					onClick={() => setShowPassword(!showPassword)}
					src={`/content/images/icons/${showPassword ? "eye-close.svg" : "eye-icon.svg"}`}
					className="eye-icon"
					alt="eye"
				/>
				<input
                    {...field}
					className={hasError && "input-error"}
					type={showPassword ? "text" : "password"}
					placeholder={placeholder}
                    autoComplete="off"
				/>
			</div>
			{hasError && <div className="form-error-message">{error}</div>}
		</div>
	);
};

export default PasswordInput;
