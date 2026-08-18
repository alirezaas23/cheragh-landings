import { useState, useRef } from "react";
import * as Yup from "yup";
import { Formik, Form, Field } from "formik";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userService } from "../../../../../../services/userService";
import { getUserAbilitiesList } from "../../../../../../redux/features/userSlice";
import toast from "react-hot-toast";
import Input from "../../../../../../components/common/Input";
import VideoPlayer from "../../../../../../components/common/VideoPlayer";

const EditContent = ({ baseUrl, type, kind, broker, setState, setPlayDesktopVideo }) => {
	const [playVideo] = useState("active");
	const [submitLoading, setSubmitLoading] = useState(false);
	const [notFoundError, setNotFoundError] = useState(false);

	const formikRef = useRef();

	const initialValues = {
		code: "",
	};

	const validationSchema = Yup.object({
		code: Yup.string()
			.trim()
			.required("کد کابین الزامی است.")
			.min(3, "کد کابین باید حداقل 3 کاراکتر باشد.")
			.max(200, "کد کابین باید حداکثر 200 کاراکتر باشد.")
			.matches(/^[A-Za-z0-9@._-]+$/, "کد وارد شده نامعتبر است."),
	});

	const dispatch = useDispatch();
	const navigate = useNavigate();

	const openTutorial = () => {
		setState("active");
		setPlayDesktopVideo("active");
	};

	const handleSubmit = async (values) => {
		setSubmitLoading(true);

		const data = {
			brokerCode: values.code.trim(),
			broker: broker.value,
			setup: type,
			stage: `/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}/status`,
		};

		try {
			await userService.addAbility(data);

			// addAbility returns a message/id, not the abilities list — refetch to get the new status.
			dispatch(getUserAbilitiesList());

			toast.success("درخواست شما با موفقیت ثبت شد.");
			navigate(`/${baseUrl}/setup/${type}/kind/${kind}/broker/${broker.value.replace(" ", "-")}/status`, { replace: true });
		} catch (error) {
			if (error.status === 404 || error.status === 405 || error.status === 504) {
				setNotFoundError(true);
			} else {
				var validationErrors = error.response.data.validationErrors;
				if (validationErrors && validationErrors.length) {
					validationErrors.forEach((err) => {
						toast.error(err.message);
					});
				}

				if (error.response.data.message !== "" && error.response.data.message) {
					toast.error(error.response.data.message);
				}
			}
		} finally {
			setSubmitLoading(false);
		}
	};

	return (
		<div className="content-body">
			{!broker.mobileEditTutorialName && (
				<button
					className="button button-blue text-black w-100 mb-20 div-icon disable-select"
					onClick={openTutorial}>
					<img
						src="/content/images/icons/question-notification-circle-black_1.svg"
						alt="Question Icon"
					/>
					<span>نمی‌دانم کد {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} کجاست</span>
				</button>
			)}
			<div className="card">
				{broker.mobileEditTutorialName && (
					<div className="card-header p-0">
						<VideoPlayer
							className="video-mobile max-height-none no-radius"
							mainClassName="top-border-radius"
							videoAddress={`brokers-edit/${broker.mobileEditTutorialName}`}
							state={playVideo}
						/>
					</div>
				)}
				<div className="card-body items-center highlights">
					<div className="text-center">
						<span className="alert alert-green-light no-outline">به مرحله آخر رسیدیم 🎉</span>
						<h4 className="mt-15">کد {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} خود را وارد کنید</h4>
						<span className="description mt-10 text-center">کد {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} را در کادر پایین وارد کنید تا مراحل ستاپ کامل شود.</span>
					</div>
					<div className="activate-div w-100">
						<div className="activate-options-div">
							<div className="form-control disable-select">
								<Formik
									innerRef={formikRef}
									initialValues={initialValues}
									validationSchema={validationSchema}
									onSubmit={handleSubmit}>
									<Form>
										<label className="description">وارد کردن کد {type === "crypto" ? "بروکر یا صرافی" : "بروکر"}</label>
										<Field
											name="code"
											type="text"
											imageAddress="choose-broker.svg"
											placeholder={`کد ${type === "crypto" ? "بروکر یا صرافی" : "بروکر"} شما`}
											autoComplete={false}
											component={Input}
										/>
									</Form>
								</Formik>

								<div className="div-icon">
									<img
										style={{ width: "16px", height: "auto" }}
										src="/content/images/icons/helper text icon.svg"
										alt="helper text"
									/>
									<span className="description-span">فقط کد گرفته شده از {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} خود را در اینجا وارد کنید.</span>
								</div>
							</div>
						</div>
					</div>

					{notFoundError ? (
						<div className="tw-w-full tw-p-4 tw-bg-red-50 tw-border tw-border-red-200 tw-rounded-2xl tw-shadow-md">
							<div className="tw-flex tw-items-start tw-gap-3">
								<div className="tw-text-start">
									<h3 className="tw-text-sm tw-font-semibold tw-text-red-700">محدودیت فعالسازی</h3>
									<p
										className="tw-mt-2 !tw-text-xs tw-text-red-600 !tw-leading-normal tw-text-justify"
										style={{ fontSize: "13px" }}>
										با توجه به موقعیت جغرافیایی شما، در حال حاضر امکان فعالسازی وجود ندارد. لطفا از طریق لینک های زیر با پشتیبانی در ارتباط باشید.
									</p>
									<div className="tw-flex tw-justify-center tw-gap-1">
										<a
											href="https://ble.ir/cheragh_admin"
											target="_blank"
											className="tw-inline-block tw-mt-4 tw-px-4 tw-py-2 tw-text-xs tw-font-medium tw-text-black tw-bg-yellow-400 hover:tw-bg-yellow-500 tw-rounded-lg tw-transition">
											پشتیبانی بله
										</a>
										<a
											href="https://t.me/Cheragh_admin"
											target="_blank"
											className="tw-inline-block tw-mt-4 tw-px-4 tw-py-2 tw-text-xs tw-font-medium tw-text-white tw-bg-blue-500 hover:tw-bg-blue-600 tw-rounded-lg tw-transition">
											پشتیبانی تلگرام
										</a>
									</div>
								</div>
							</div>
						</div>
					) : (
						<></>
					)}

					<div className="row w-100">
						<div className="col">
							<button
								onClick={() => formikRef.current.submitForm()}
								disabled={`${submitLoading ? "disabled" : ""}`}
								className={`button button-black w-100 ${submitLoading && "div-icon"} disable-select`}>
								<span>ارسال جهت بررسی</span>
							</button>
						</div>
					</div>

					<div
						onClick={openTutorial}
						className="mt-10 div-icon cursor-pointer text-center"
						title="مشاهده آموزش">
						<img
							src="/content/images/icons/question-notification-circle_1.svg"
							alt="question"
						/>
						<span className="description">کد {type === "crypto" ? "بروکر یا صرافی" : "بروکر"} چیه و از کجا پیداش کنم؟</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default EditContent;
