const DividerWithText = (props) => {
  return (
    <div className="divider">
      <div></div>
      <span>{props.text}</span>
      <div></div>
    </div>
  );
};

export default DividerWithText;
