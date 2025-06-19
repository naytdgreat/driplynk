const FormsHeader = (props) => {
  return (
    <div className="forms-header">
      <span>
        <img src={props.iconUrl} alt={props.alt} className="logo" />
      </span>
      <h2>{props.heading}</h2>
      <p>{props.subheading}</p>
    </div>
  );
};

export default FormsHeader;
