// redux/reducers/uiReducer.js
const initialState = {
  activeTheme: "light",
  activeProfileTab: "profile", // default tab
  activeProfileContent: "profile-edit", // default content
  activeOrderHistoryPage: "orderHistory", // default order history page
  activeOrder: null, // default active order
  activeReviewPage: "reviewHistory", // default review page
  activeCart: null,
  tempData: null,
  activeLanguage: "de",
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
    case "SET_ACTIVE_REVIEW_PAGE":
      return { ...state, activeReviewPage: action.payload };
    case "SET_ACTIVE_PRODUCT":
      return { ...state, activeProduct: action.payload };
    case "SET_ACTIVE_THEME":
      return { ...state, activeTheme: action.payload };
    case "SET_ACTIVE_CART":
      return { ...state, activeCart: action.payload };
    case "SET_TEMP_DATA":
      return { ...state, tempData: action.payload };
    default:
      return state;
  }
}
