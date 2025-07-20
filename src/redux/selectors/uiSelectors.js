// redux/selectors/uiSelector.js
export const selectActiveTheme = (state) => state.ui.activeTheme;
export const selectActiveProfileTab = (state) => state.ui.activeProfileTab;
export const selectActiveProfileContent = (state) =>
  state.ui.activeProfileContent;
export const selectActiveNav = (state) => state.ui.activeNav;
export const selectActiveOrderHistoryPage = (state) =>
  state.ui.activeOrderHistoryPage;
export const selectActiveOrder = (state) => state.ui.activeOrder;
export const selectActiveReviewPage = (state) => state.ui.activeReviewPage;
export const selectActiveProduct = (state) => state.ui.activeProduct;
export const selectActiveCart = (state) => state.ui.activeCart;
export const selectTempData = (state) => state.ui.tempData;
