const SubmitButton = (props) => {
  return (
    <div className="form-group submit">
      <button disabled={props.disabled} type={props.type || "submit"}>
        {props.text || "Submit"}
      </button>
    </div>
  );
};

export default SubmitButton;
