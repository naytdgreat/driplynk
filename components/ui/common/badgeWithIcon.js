import { PiWarningCircleFill } from "react-icons/pi";
import { PiWarningFill } from "react-icons/pi";
import { RiCheckboxCircleFill } from "react-icons/ri";

const BadgeWithIcon = ({ text, type, bRadius, icon, color }) => {
  let bgColor;
  //let icon;
  if (type == "success") {
    bgColor = "rgba(224, 250, 236, 1)";
  } else if (type == "error") {
    bgColor = "rgba(255, 235, 236, 1)";
  } else if (type == "warning") {
    bgColor = "rgba(255, 241, 235, 1)";
  }
  return (
    <span
      className={`badge ${type}`}
      style={{
        color: `${color}`,
        padding: "3px 8px",
        backgroundColor: `${bgColor}`,
        borderRadius: `${bRadius}`,
      }}
    >
      {icon}
      {text}
    </span>
  );
};

export default BadgeWithIcon;
