import { setActiveTheme } from "@/redux/actions/uiActions";
import { selectActiveTheme } from "@/redux/selectors/uiSelectors";
import { useDispatch, useSelector } from "react-redux";

const SettingsSidebar = () => {
  const dispatch = useDispatch();
  const activeTheme = useSelector(selectActiveTheme);
  const toggleTheme = () => {
    dispatch(setActiveTheme(activeTheme === "dark" ? "light" : "dark"));
    console.log(activeTheme);
  };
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
        <img
          onClick={toggleTheme}
          src={
            activeTheme === "light"
              ? "/images/icons/toggle-off.png"
              : "/images/icons/toggle-on.png"
          }
        />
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
