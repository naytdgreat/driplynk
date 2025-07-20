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

export const setActiveOrderHistoryPage = (page) => ({
  type: "SET_ACTIVE_ORDER_HISTORY_PAGE",
  payload: page,
});

export const setActiveOrder = (order) => ({
  type: "SET_ACTIVE_ORDER",
  payload: order,
});

export const setActiveReviewPage = (page) => ({
  type: "SET_ACTIVE_REVIEW_PAGE",
  payload: page,
});

export const setActiveProduct = (product) => ({
  type: "SET_ACTIVE_PRODUCT",
  payload: product,
});

export const setActiveTheme = (theme) => ({
  type: "SET_ACTIVE_THEME",
  payload: theme,
});

export const setActiveCart = (cart) => ({
  type: "SET_ACTIVE_CART",
  payload: cart,
});

export const setTempData = (data) => ({
  type: "SET_TEMP_DATA",
  payload: data,
});
