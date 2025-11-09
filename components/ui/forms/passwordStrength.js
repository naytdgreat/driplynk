import { useTranslations } from "next-intl";

const PasswordStrength = (props) => {
  const t = useTranslations("loginPage");
  const uppercase = /[A-Z]/.test(props.value) ? true : false;
  const number = /\d/.test(props.value) ? true : false;
  const charLength = props.value && props.value.length >= 8 ? true : false;

  const getProgressBars = () => {
    const fulfilledCount = [uppercase, number, charLength].filter(
      Boolean
    ).length;

    return (
      <div className="progress-bars">
        <span
          className={
            fulfilledCount >= 1
              ? fulfilledCount === 1
                ? "red"
                : fulfilledCount === 2
                ? "orange"
                : "green"
              : ""
          }
        ></span>
        <span
          className={
            fulfilledCount >= 2
              ? fulfilledCount === 2
                ? "orange"
                : "green"
              : ""
          }
        ></span>
        <span className={fulfilledCount >= 3 ? "green" : ""}></span>
      </div>
    );
  };

  return (
    <div className="pass-strength">
      {getProgressBars()}
      <span>{t("mustContain")}</span>
      <div className="criterias">
        <div>
          <img
            src={
              uppercase
                ? `/images/icons/checkmark-green.svg`
                : `/images/icons/checkmark.svg`
            }
          />
          <span>{t("atLeast1Uppercase")}</span>
        </div>
        <div>
          <img
            src={
              number
                ? `/images/icons/checkmark-green.svg`
                : `/images/icons/checkmark.svg`
            }
          />
          <span>{t("atLeast1Number")}</span>
        </div>
        <div>
          <img
            src={
              charLength
                ? `/images/icons/checkmark-green.svg`
                : `/images/icons/checkmark.svg`
            }
          />
          <span>{t("atLeast8Chars")}</span>
        </div>
      </div>
    </div>
  );
};

export default PasswordStrength;
