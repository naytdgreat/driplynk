import { TbPointFilled } from "react-icons/tb";

const BulletWithBg = ({ pointColor, text, bgColor, bRadius }) => {
  return (
    <span
      className="bullet-point"
      style={{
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
