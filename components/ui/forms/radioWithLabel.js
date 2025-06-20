const RadioWithLabel = ({
  type,
  name,
  label,
  checked,
  errors,
  onChange,
  ...rest
}) => {
  return (
    <div className="form-group radio-with-label">
      <label>
        <input
          name={name}
          type="radio"
          checked={checked}
          onChange={onChange}
          {...rest}
        />
        {label}
      </label>
      {errors && (
        <div className="errors">
          <img src="/images/icons/information-fill.svg" />
          <span className="error-message">{errors.message}</span>
        </div>
      )}
    </div>
  );
};

export default RadioWithLabel;
