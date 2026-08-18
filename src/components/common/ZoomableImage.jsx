import { useState } from "react";

const ZoomableImage = ({ src, alt, className }) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<div className="zoom-in-btn cursor-pointer">
				<img
					src="/content/images/icons/item-zoom-loap.svg"
					alt="zoom in"
					onClick={() => setIsOpen(true)}
				/>
			</div>
			<img
				className={`cursor-pointer ${className}`}
				src={src}
				alt={alt}
				onClick={() => setIsOpen(true)}
			/>

			{isOpen && (
				<div
					className="zoomable-div"
					onClick={() => setIsOpen(false)}>
					<img
						className="close-btn"
						src="/content/images/icons/close.svg"
						alt="close"
						onClick={() => setIsOpen(false)}
					/>

					<img
						src={src}
						alt={alt}
						onClick={(e) => e.stopPropagation()}
					/>
				</div>
			)}
		</>
	);
};

export default ZoomableImage;
