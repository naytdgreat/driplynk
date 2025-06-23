import React, {
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";

const OTPVerification = forwardRef((props, ref) => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  // Expose the OTP value and completion status to parent component
  useImperativeHandle(ref, () => ({
    getOtpValue: () => otp.join(""),
    isComplete: () => otp.every((digit) => digit !== ""),
  }));

  const handleChange = (index, value) => {
    // Only allow digits
    if (value && !/^[0-9]$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus to next input if a digit was entered
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text/plain").trim();

    // Only proceed if pasted data is 6 digits
    if (/^\d{6}$/.test(pasteData)) {
      const pasteArray = pasteData.split("");
      const newOtp = [...otp];

      pasteArray.forEach((digit, i) => {
        if (i < 6) {
          newOtp[i] = digit;
        }
      });

      setOtp(newOtp);

      // Focus the last input
      if (pasteArray.length >= 6) {
        inputRefs.current[5].focus();
      } else {
        inputRefs.current[pasteArray.length].focus();
      }
    }
  };

  return (
    <div className="otp-inputs">
      {otp.map((digit, index) => (
        <input
          key={index}
          type="text"
          maxLength="1"
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          ref={(el) => (inputRefs.current[index] = el)}
          className="otp-input"
        />
      ))}
    </div>
  );
});

OTPVerification.displayName = "OTPVerification";

export default OTPVerification;
