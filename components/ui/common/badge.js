const Badge = ({ text, type }) => {
  return <span className={`badge ${type}`}>{text}</span>;
};

export default Badge;
