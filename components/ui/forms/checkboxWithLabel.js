const CheckboxWithLabel = (props) => {
  return (
    <div className="form-group checkbox-with-label">
      <label>
        <input
          name={props}
          type="checkbox"
          checked={props.checked}
          onChange={props.onChange}
        />
        {props.label}
      </label>
    </div>
  );
};

export default CheckboxWithLabel;
