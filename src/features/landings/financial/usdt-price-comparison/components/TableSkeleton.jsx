import Skeleton from "react-loading-skeleton";

const TableSkeleton = () => {
	return (
		<div className="tw-rounded-lg tw-border tw-bg-card tw-p-4 tw-space-y-4">
			<div className="grid grid-cols-5 gap-4">
				{[...Array(5)].map((_, i) => (
					<Skeleton
						key={i}
						className="tw-h-6 tw-w-full"
					/>
				))}
			</div>
			{[...Array(3)].map((_, row) => (
				<div
					key={row}
					className="tw-grid tw-grid-cols-5 tw-gap-4">
					{[...Array(5)].map((_, i) => (
						<Skeleton
							key={i}
							className="tw-h-10 tw-w-full"
						/>
					))}
				</div>
			))}
		</div>
	);
};

export default TableSkeleton;
