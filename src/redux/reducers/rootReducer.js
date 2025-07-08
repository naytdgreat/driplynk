import { combineReducers } from "redux";
import { authReducer } from "../reducers/authReducer";
import uiReducer from "./uiReducer"; // Change this line to import the default export

const rootReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer, // This should now correctly reference the reducer function
});

export default rootReducer;
