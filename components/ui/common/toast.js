const Toast = (props) => {
  const items = props.items;
  return (
    <div className="Toast-list">
      {items.map((item) => {
        <div className={`toast ${item.color}`}>
          <img src={item.icon} alt="icon" className="icon" />
          <div>
            {item.heading && <h5>Congratulations</h5>}
            <span>{item.message}</span>
          </div>
          <img src="/images/icons/close.svg" alt="close" className="close" />
        </div>;
      })}
    </div>
  );
};

export default Toast;
