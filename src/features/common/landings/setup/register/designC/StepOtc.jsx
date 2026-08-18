import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { authService } from "../../../../../../services/authService";
import { setToken } from "../../../../../../redux/features/authSlice";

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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputsRef = useRef([]);

  const handleSubmit = async () => {
    const codeValue = inputsRef.current.map((item) => item.value).join("");

    if (codeValue.length < 5) {
      toast.error("کد فعال‌سازی وارد شده نامعتبر می‌باشد.");
      return;
    }

    setIsSubmitting(true);

    const data = {
      emailOrMobile: email,
      code: codeValue,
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
      setIsSubmitting(false);
    }
  };

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (value.length === 1 && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleOnKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (index > 0) {
        e.target.value = "";
        inputsRef.current[index - 1].focus();
      }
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
    <div onSubmit={handleSubmit}>
      <div className="number-inputs">
        {[...Array(5)].map((_, i) => (
          <input
            key={i}
            type="number"
            inputMode="numeric"
            maxLength={1}
            ref={(el) => (inputsRef.current[i] = el)}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleOnKeyDown(e, i)}
          />
        ))}
      </div>

      <button
        className="button button-black w-100 mt-30"
        onClick={handleSubmit}
        disabled={isSubmitting ? "disabled" : ""}
      >
        {isSubmitting ? "منتظر بمانید" : "ادامه"}
        {isSubmitting && <span className="loader"></span>}
      </button>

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
    </div>
  );
};

export default StepOtc;
