// src/redux/actions/authActions.js
import axios from "axios";
import { AUTH_ACTION_TYPES } from "../reducers/authReducer";

export const loginUser = (credentials) => async (dispatch) => {
  dispatch({ type: AUTH_ACTION_TYPES.LOGIN_REQUEST });

  try {
    const response = await axios.post(
      "https://driplynkapi.coderigi.co/v1/auth/login",
      credentials
    );

    if (!response.data.status) {
      throw new Error(response.data.message || "Login failed");
    }

    dispatch({
      type: AUTH_ACTION_TYPES.LOGIN_SUCCESS,
      payload: response.data,
    });

    // Store tokens securely
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "accessToken",
        response.data.data.authorization.access_token
      );
      localStorage.setItem(
        "refreshToken",
        response.data.data.authorization.refresh_token
      );
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.data.authorization.access_token}`;
    }

    return {
      user: {
        id: response.data.data.user_id,
        name: response.data.data.name,
        email: response.data.data.email,
        role: response.data.data.role,
      },
      accessToken: response.data.data.authorization.access_token,
    };
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;

    dispatch({
      type: AUTH_ACTION_TYPES.LOGIN_FAIL,
      payload: { message: errorMessage },
    });

    // Clear storage on error
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      delete axios.defaults.headers.common["Authorization"];
    }

    throw errorMessage;
  }
};

export const logoutUser = () => (dispatch) => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    delete axios.defaults.headers.common["Authorization"];
  }
  dispatch({ type: AUTH_ACTION_TYPES.LOGOUT });
};
