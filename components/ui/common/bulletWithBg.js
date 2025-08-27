import { TbPointFilled } from "react-icons/tb";

const BulletWithBg = ({
  pointColor,
  text,
  bgColor,
  bRadius,
  border = "none",
}) => {
  return (
    <span
      className="bullet-point"
      style={{
        border: border,
        color: pointColor,
        backgroundColor: `${bgColor}`,
        borderRadius: `${bRadius}`,
      }}
    >
      <TbPointFilled style={{ color: `${pointColor}` }} /> {text}
    </span>
  );
};

export default BulletWithBg;
