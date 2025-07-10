// redux/reducers/uiReducer.js
const initialState = {
  activeProfileTab: "profile", // default tab
  activeProfileContent: "profile-edit", // default content
  activeOrderHistoryPage: "orderHistory", // default order history page
  activeOrder: null, // default active order
};

export default function uiReducer(state = initialState, action) {
  switch (action.type) {
    case "SET_ACTIVE_PROFILE_TAB":
      return { ...state, activeProfileTab: action.payload };
    case "SET_ACTIVE_PROFILE_CONTENT":
      return { ...state, activeProfileContent: action.payload };
    case "SET_ACTIVE_NAV":
      return { ...state, activeNav: action.payload };
    case "SET_ACTIVE_ORDER_HISTORY_PAGE":
      return { ...state, activeOrderHistoryPage: action.payload };
    case "SET_ACTIVE_ORDER":
      return { ...state, activeOrder: action.payload };
    default:
      return state;
  }
}
