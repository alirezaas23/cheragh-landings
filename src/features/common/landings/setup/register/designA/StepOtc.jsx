import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { Formik, Form, Field } from "formik";
import { authService } from "../../../../../../services/authService";
import { setToken } from "../../../../../../redux/features/authSlice";
import toast from "react-hot-toast";
import Input from "../../../../../../components/common/Input";
import SubmitButton from "../../../../../../components/common/SubmitButton";

const StepOtc = ({ email, redirectUrl }) => {
  const [resendCodeLoading, setResendCodeLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);

  const timerRef = useRef(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const startTime = () => {
    setResendTimer(60);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;

          return 0;
        }

        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    startTime();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const initialValues = {
    code: "",
  };

  const validationSchema = Yup.object({
    code: Yup.string()
      .matches(/^[0-9]+$/, "فقط عدد مجاز است")
      .required("کد فعال‌سازی الزامی است.")
      .min(5, "کد فعال‌سازی باید حداقل ۵ کاراکتر باشد.")
      .max(5, "کد فعال‌سازی باید حداکثر ۵ کاراکتر باشد."),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setSubmitting(true);

    const data = {
      emailOrMobile: email,
      code: values.code,
      type: "register",
    };

    try {
      // ApiResponse<{ tokens: { accessToken, refreshToken, refreshTokenExpiration } }>
      const response = await authService.verifyCode(data);
      const tokens = response.data.data.tokens;

      await dispatch(
        setToken({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          refreshTokenExpiration: tokens.refreshTokenExpiration,
        }),
      );

      toast.success("خوش آمدید!");

      try {
        if (window._paq) {
          window._paq.push(["trackEvent", "Registration", "Success"]);
        }
        // eslint-disable-next-line no-unused-vars, no-empty
      } catch (error) {}

      navigate(redirectUrl);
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

  const handleResendCode = async () => {
    setResendCodeLoading(true);

    const data = {
      emailOrMobile: email,
      type: "register",
    };

    try {
      await authService.resendVerifyCode(data);
      toast.success("کد فعال‌سازی ارسال شد.");

      setResendTimer(60);
      startTime();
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
      setResendCodeLoading(false);
    }
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form method="post">
            <Field
              name="code"
              type="number"
              imageAddress="phone.svg"
              placeholder="کد فعال‌سازی ۵ رقمی"
              autoComplete={false}
              inputMode="numeric"
              component={Input}
            />

            <SubmitButton
              buttonClassName="button-black w-100 mt-30"
              label={isSubmitting ? "منتظر بمانید" : "ادامه"}
              loader={isSubmitting ? true : false}
            />
          </Form>
        )}
      </Formik>
      <div className="text-center mt-20 description">
        {resendTimer > 0 ? (
          <span>{resendTimer} ثانیه تا ارسال مجدد</span>
        ) : (
          <>
            {resendCodeLoading ? (
              <span className="cursor-not-allowed" style={{ color: "#22b8d9" }}>
                منتظر بمانید
              </span>
            ) : (
              <span
                onClick={handleResendCode}
                className="cursor-pointer"
                style={{ color: "#22b8d9" }}
              >
                ارسال مجدد کد
              </span>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default StepOtc;
