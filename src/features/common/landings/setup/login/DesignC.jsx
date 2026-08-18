import { useState } from "react";
import * as Yup from "yup";
import { Formik, Form, Field } from "formik";
import { authService } from "../../../../../services/authService";
import toast from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";
import Cookies from "js-cookie";
import { setToken } from "../../../../../redux/features/authSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { userService } from "../../../../../services/userService";
import { setUserAbilitiesDataState } from "../../../../../redux/features/userSlice";
import { hasPanelAccess } from "../../../../../utils/panelAccess";
import Input from "../../../../../components/common/Input";
import PasswordInput from "../../../../../components/common/PasswordInput";
import SubmitButton from "../../../../../components/common/SubmitButton";
import { Link } from "react-router-dom";

const DesignC = ({ baseUrl, redirectUrl, platformSource, landingSource, landingTopic, showTabPane = true, isNavigate = true, onLogin }) => {
	const [googleAuthLoading, setGoogleAuthLoading] = useState(false);

	//#region Formik Config

	const initialValues = {
		emailOrMobile: "",
		password: "",
	};

	const validationSchema = Yup.object({
		emailOrMobile: Yup.string().trim().required("ایمیل یا شماره موبایل الزامی می‌باشد.").max(100, "ایمیل یا شماره موبایل نمیتواند بیشتر از ۱۰۰ کاراکتر باشد."),
		password: Yup.string().min(3, "کلمه عبور باید حداقل ۳ کاراکتر باشد.").required("کلمه عبور الزامی می‌باشد."),
	});

	const handleSubmit = async (values, { setSubmitting }) => {
		setSubmitting(true);

		const data = {
			emailOrMobile: values.emailOrMobile,
			password: values.password,
			rememberMe: false,
		};

		try {
			const response = await authService.login(data);
			const tokens = response.data.data;

			await handleSetTokenAndRedirect(tokens);
		} catch (error) {
			var validationErrors = error.response.data.validationErrors;
			if (validationErrors && validationErrors.length) {
				validationErrors.forEach((err) => {
					toast.error(err.message);
				});
			}

			if (error.response.data.message !== "" && error.response.data.message) {
				toast.error(error.response.data.message);
			}
		} finally {
			setSubmitting(false);
		}
	};

	//#endregion

	const navigate = useNavigate();
	const dispatch = useDispatch();

	//#region Google Authentication

	const googleLogin = useGoogleLogin({
		onSuccess: async (tokenResponse) => {
			try {
				setGoogleAuthLoading(true);

				const { access_token } = tokenResponse;

				let refValue = Cookies.get("ref");

				const data = {
					token: access_token,
					registerSource: refValue != null ? refValue : "Web",
					platformSource: platformSource,
					landingSource: landingSource,
					landingTopic: landingTopic,
				};

				const response = await authService.googleRegister(data);
				const tokens = response.data.data;

				await handleSetTokenAndRedirect(tokens);
			} catch (error) {
				var validationErrors = error.response?.data?.validationErrors;
				if (validationErrors && validationErrors.length) {
					validationErrors.forEach((err) => {
						toast.error(err.message);
					});
				}

				if (error.response?.data?.message) {
					toast.error(error.response.data.message);
				}
			} finally {
				setGoogleAuthLoading(false);
			}
		},
		onError: () => {
			toast.error("خطا در لاگین گوگل");
		},
	});

	//#endregion

	const handleSetTokenAndRedirect = async (tokens) => {
		await dispatch(
			setToken({
				accessToken: tokens.accessToken,
				refreshToken: tokens.refreshToken,
				refreshTokenExpiration: tokens.refreshTokenExpiration,
			}),
		);

		if (isNavigate) {
			try {
				const response = await userService.getUserAbilities();
				const abilities = response.data.data || response.data.Data || [];

				if (!abilities.length) {
					navigate(redirectUrl);
					return;
				}

				dispatch(setUserAbilitiesDataState(abilities));

				const statusOf = (a) => a.status || a.Status;
				const setupTypeOf = (a) => a.setupType || a.SetupType;
				const brokerNameOf = (a) => a.brokerName || a.BrokerName || a.broker || a.Broker;

				if (hasPanelAccess(abilities)) {
					window.location.replace(`https://cheragh.com/user/dashboard`);
				} else {
					let broker = abilities.find((a) => statusOf(a) === "Waiting");
					if (!broker) {
						broker = abilities[0];
					}

					const brokerName = broker && brokerNameOf(broker);
					if (!broker || !brokerName) {
						navigate(redirectUrl);
						return;
					}

					const setupType = setupTypeOf(broker);
					if (setupType === "ForexLive" || setupType === "ForexChannel" || setupType === "Expert") {
						navigate(`/${baseUrl}/setup/forex/kind/code/broker/${brokerName.replace(" ", "-")}/status`, { replace: true });
					} else if (setupType === "CryptoLive" || setupType === "CryptoChannel") {
						navigate(`/${baseUrl}/setup/crypto/kind/register/broker/${brokerName.replace(" ", "-")}/status`, { replace: true });
					}
				}
			} catch {
				navigate(redirectUrl);
			}
		} else if (onLogin) {
			onLogin();
		}
	};

	return (
		<div className="main-container">
			<div className="main-content">
				<div className="content-body items-center">
					{showTabPane ? (
						<div className="custom-tab">
							<div className="custom-tab-header">
								<Link
									to={`/${baseUrl}/register`}
									type="button"
									className="tab-btn">
									<span
										className="text-black"
										style={{ fontSize: "14px" }}>
										ثبت‌نام
									</span>
								</Link>
								<button
									type="button"
									className="tab-btn active">
									<span>ورود</span>
								</button>
							</div>
						</div>
					) : (
						<></>
					)}
					<div className="card">
						<div className="card-body items-center highlights">
							<div className="card-title text-center p-0">
								<h2>به چراغ خوش آمدید</h2>
								<span className="description text-center">برای ورود به حساب در چراغ، اطلاعات خود را وارد کنید.</span>
							</div>

							<div className="w-100">
								<div className="register-area">
									<button
										disabled={googleAuthLoading ? "disabled" : ""}
										type="button"
										className="button button-google div-icon w-100"
										onClick={() => googleLogin()}>
										<img
											src="/content/images/icons/google-colored.svg"
											alt="Google"
										/>
										<span>{googleAuthLoading ? "منتظر بمانید" : "ورود با گوگل"}</span>
										{googleAuthLoading && (
											<span
												className="loader"
												style={{ borderColor: "black" }}></span>
										)}
									</button>
									<div className="email-register">
										<h6>یا ورود با ایمیل یا شماره</h6>
									</div>
								</div>
								<Formik
									initialValues={initialValues}
									validationSchema={validationSchema}
									onSubmit={handleSubmit}>
									{({ isSubmitting }) => (
										<Form method="post">
											<Field
												name="emailOrMobile"
												type="text"
												imageAddress="email-black.svg"
												placeholder="ایمیل یا شماره موبایل"
												component={Input}
											/>
											<Field
												name="password"
												placeholder="کلمه عبور"
												component={PasswordInput}
											/>
											<SubmitButton
												buttonClassName="button-black w-100 mt-30"
												label={isSubmitting ? "منتظر بمانید" : "ورود"}
												loader={isSubmitting ? true : false}
											/>
										</Form>
									)}
								</Formik>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DesignC;
