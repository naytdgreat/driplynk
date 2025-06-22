const AccountDropdown = (props) => {
  return (
    <div className={`account-drpdwn ${props.display}`}>
      <div className="head">
        <img src="/images/illustrations/avatar.png" alt="avatar" />
        <div>
          <h4>Kevin Andrews</h4>
          <span>kevinandrews@gmail.com</span>
        </div>
      </div>
      <nav className="body">
        <span>Profile</span>
        <span>Settings</span>
        <span>Information</span>
        <span>Logout</span>
      </nav>
    </div>
  );
};

export default AccountDropdown;
