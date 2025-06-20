const CheckboxWithLabel = ({
  type,
  name,
  label,
  checked,
  errors,
  onChange,
  ...rest
}) => {
  return (
    <div className="form-group checkbox-with-label">
      <label>
        <input
          name={name}
          type="checkbox"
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

export default CheckboxWithLabel;
