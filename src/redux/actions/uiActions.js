// redux/actions/uiActions.js
export const setActiveProfileTab = (tab) => ({
  type: "SET_ACTIVE_PROFILE_TAB",
  payload: tab,
});

export const setActiveProfileContent = (content) => ({
  type: "SET_ACTIVE_PROFILE_CONTENT",
  payload: content,
});

export const setActiveNav = (nav) => ({
  type: "SET_ACTIVE_NAV",
  payload: nav,
});
