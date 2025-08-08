import { TbPointFilled } from "react-icons/tb";

const BulletText = ({ pointColor, text }) => {
  return (
    <span className="bullet-point">
      <TbPointFilled style={{ color: `${pointColor}` }} /> {text}
    </span>
  );
};

export default BulletText;
