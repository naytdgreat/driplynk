const SettingsSidebar = () => {
  return (
    <aside>
      <div>
        <div>
          <img src="/images/icons/notification-square.svg" />
          <span>Notifications</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div>
        <div>
          <img src="/images/icons/security-lock.svg" />
          <span>Security</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>

      <div>
        <div>
          <img src="/images/icons/language-square.svg" />
          <span>Language</span>
        </div>
        <img src="/images/icons/arrow-right.svg" />
      </div>
      <div>
        <div>
          <img src="/images/icons/shopping-bag-favorite.svg" />
          <span>Dark Mode</span>
        </div>
        <img src="/images/icons/toggle-off.svg" />
      </div>
      <div>
        <div>
          <img src="/images/icons/logout.svg" />
          <span style={{ color: "rgba(179, 38, 30, 1)" }}>Log out</span>
        </div>
      </div>
    </aside>
  );
};

export default SettingsSidebar;
