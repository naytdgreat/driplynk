const RadioLabeled = ({ name, label, value, errors, ...rest }) => {
  return (
    <div className="form-group radio-labeled">
      <input name={name} type="radio" value={value} {...rest} />
      <label> {label}</label>
    </div>
  );
};

export default RadioLabeled;
