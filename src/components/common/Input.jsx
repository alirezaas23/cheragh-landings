const Input = ({ field, form, imageAddress, type, placeholder, autoComplete = true, inputMode, inputClassName, autoFocus = false, isDisabled = false }) => {
	const imagePath = `/content/images/icons/${imageAddress}`;

	const error = form.errors[field.name];
	const touched = form.touched[field.name];
	const hasError = touched && error;

	return (
		<div className="form-control">
			<div className="form-icon">
				<img
					src={imagePath}
					alt={type}></img>
				<input
					{...field}
					className={`${inputClassName} ${hasError && "input-error"}`}
					type={type}
					placeholder={placeholder}
					autoComplete={autoComplete ? "on" : "off"}
					inputMode={inputMode}
					autoFocus={autoFocus}
					disabled={isDisabled ? "disabled" : ""}
				/>
			</div>
			{hasError && <div className="form-error-message">{error}</div>}
		</div>
	);
};

export default Input;
