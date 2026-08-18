import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { Formik, Form, Field } from "formik";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { authService } from "../../../../../../services/authService";
import { useGoogleLogin } from "@react-oauth/google";
import { setToken } from "../../../../../../redux/features/authSlice";
import { userService } from "../../../../../../services/userService";
import { setUserAbilitiesDataState } from "../../../../../../redux/features/userSlice";
import { hasPanelAccess } from "../../../../../../utils/panelAccess";
import Input from "../../../../../../components/common/Input";
import PasswordInput from "../../../../../../components/common/PasswordInput";
import SubmitButton from "../../../../../../components/common/SubmitButton";

const StepIdentity = ({
  setEmail,
  setStep,
  redirectUrl,
  baseUrl,
  platformSource,
  landingSource,
  landingTopic,
  isTrial = false,
}) => {
  const [googleAuthLoading, setGoogleAuthLoading] = useState(false);
  const [notFoundError, setNotFoundError] = useState(false);

  //#region Formik

  const initialValues = {
    emailOrMobile: "",
    password: "",
  };

  let minLengthMessage;
  let maxLengthMessage;
  let requiredMessage;
  let inputText;

  switch (import.meta.env.VITE_AUTH_TYPE) {
    case "0":
      minLengthMessage = "ایمیل یا شماره موبایل نامعتبر است.";
      maxLengthMessage =
        "ایمیل یا شماره موبایل نمیتواند بیشتر از ۱۰۰ کاراکتر باشد.";
      requiredMessage = "ایمیل یا شماره موبایل الزامی است.";
      inputText = "ایمیل یا شماره موبایل";
      break;
    case "1":
      minLengthMessage = "ایمیل نامعتبر است.";
      maxLengthMessage = "ایمیل نمیتواند بیشتر از ۱۰۰ کاراکتر باشد.";
      requiredMessage = "ایمیل الزامی است.";
      inputText = "ایمیل";
      break;
    case "2":
      minLengthMessage = "شماره موبایل نامعتبر است.";
      maxLengthMessage = "شماره موبایل نمیتواند بیشتر از ۱۰۰ کاراکتر باشد.";
      requiredMessage = "شماره موبایل الزامی است.";
      inputText = "شماره موبایل";
      break;
  }

  const validationSchema = Yup.object({
    emailOrMobile: Yup.string()
      .trim()
      .required(requiredMessage)
      .max(100, maxLengthMessage)
      .min(11, minLengthMessage),
    password: Yup.string()
      .min(6, "کلمه عبور باید حداقل ۶ کاراکتر باشد.")
      .required("کلمه عبور الزامی می‌باشد."),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);

    let refValue = Cookies.get("ref");

    const data = {
      emailOrMobile: values.emailOrMobile,
      password: values.password,
      registerSource: refValue != null ? refValue : "Web",
      platformSource: platformSource,
      landingSource: landingSource,
      landingTopic: landingTopic,
    };

    try {
      await authService.register(data);
      toast.success("کد فعال‌سازی برای شما ارسال شد.");

      setEmail(values.emailOrMobile);
      setStep(2);
    } catch (error) {
      if (
        error.status === 404 ||
        error.status === 405 ||
        error.status === 504
      ) {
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
      setSubmitting(false);
    }
  };

  //#endregion

  const dispatch = useDispatch();
  const navigate = useNavigate();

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
          isTrial: isTrial,
        };

        const response = await authService.googleRegister(data);
        const gdata = response.data.data;
        const isRegister = gdata.isRegister;

        if (isRegister) {
          try {
            if (window._paq) {
              window._paq.push(["trackEvent", "Registration", "Success"]);
            }
            // eslint-disable-next-line no-unused-vars, no-empty
          } catch (error) {}
        }

        await handleSetTokenAndRedirect(gdata);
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
          navigate(
            `/${baseUrl}/setup/forex/kind/code/broker/${brokerName.replace(" ", "-")}/status`,
            { replace: true },
          );
        } else if (setupType === "CryptoLive" || setupType === "CryptoChannel") {
          navigate(
            `/${baseUrl}/setup/crypto/kind/register/broker/${brokerName.replace(" ", "-")}/status`,
            { replace: true },
          );
        }
      }
    } catch {
      navigate(redirectUrl);
    }
  };

  return (
    <>
      <div className="register-area">
        <button
          disabled={googleAuthLoading ? "disabled" : ""}
          type="button"
          className="button button-google div-icon w-100"
          onClick={() => googleLogin()}
        >
          <img src="/content/images/icons/google-colored.svg" alt="Google" />
          <span>{googleAuthLoading ? "منتظر بمانید" : "ثبت‌نام با گوگل"}</span>
          {googleAuthLoading && (
            <span className="loader" style={{ borderColor: "black" }}></span>
          )}
        </button>
        <div className="email-register">
          <h6>یا ثبت‌نام با {inputText}</h6>
        </div>
      </div>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form method="post">
            {notFoundError ? (
              <div className="tw-w-full tw-p-4 tw-bg-red-50 tw-border tw-border-red-200 tw-rounded-2xl tw-shadow-md tw-mb-3">
                <div className="tw-flex tw-items-start tw-gap-3">
                  <div className="tw-text-start">
                    <h3 className="tw-text-sm tw-font-semibold tw-text-red-700">
                      محدودیت ثبت‌نام
                    </h3>
                    <p
                      className="tw-mt-2 !tw-text-xs tw-text-red-600 !tw-leading-normal tw-text-justify"
                      style={{ fontSize: "13px" }}
                    >
                      با توجه به موقعیت جغرافیایی شما، در حال حاضر امکان ثبت‌نام
                      وجود ندارد. لطفا از طریق لینک های زیر با پشتیبانی در
                      ارتباط باشید.
                    </p>
                    <div className="tw-flex tw-justify-center tw-gap-1">
                      <a
                        href="https://ble.ir/cheragh_admin"
                        target="_blank"
                        className="tw-inline-block tw-mt-4 tw-px-4 tw-py-2 tw-text-xs tw-font-medium tw-text-black tw-bg-yellow-400 hover:tw-bg-yellow-500 tw-rounded-lg tw-transition"
                      >
                        پشتیبانی بله
                      </a>
                      <a
                        href="https://t.me/Cheragh_admin"
                        target="_blank"
                        className="tw-inline-block tw-mt-4 tw-px-4 tw-py-2 tw-text-xs tw-font-medium tw-text-white tw-bg-blue-500 hover:tw-bg-blue-600 tw-rounded-lg tw-transition"
                      >
                        پشتیبانی تلگرام
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <></>
            )}
            <Field
              name="emailOrMobile"
              type="text"
              imageAddress={
                import.meta.env.VITE_AUTH_TYPE === "2"
                  ? "phone.svg"
                  : "email-black.svg"
              }
              placeholder={inputText}
              component={Input}
            />
            <Field
              name="password"
              placeholder="کلمه عبور"
              component={PasswordInput}
            />
            <SubmitButton
              buttonClassName="button-black w-100 mt-30"
              label={isSubmitting ? "منتظر بمانید" : "ثبت نام"}
              loader={isSubmitting ? true : false}
            />
          </Form>
        )}
      </Formik>
    </>
  );
};

export default StepIdentity;
