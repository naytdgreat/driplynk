// src/redux/actions/authActions.js
import axios from "axios";
import { AUTH_ACTION_TYPES } from "../reducers/authReducer";

export const loginUser =
  (credentials, passwordAuth = false) =>
  async (dispatch) => {
    dispatch({ type: AUTH_ACTION_TYPES.LOGIN_REQUEST });

    try {
      const response = await axios.post(
        "https://driplynkapi.coderigi.co/v1" + "/auth/login",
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
          roles: response.data.data.roles,
          avatar: response.data.data.avatar,
        },
        accessToken: response.data.data.authorization.access_token,
      };
    } catch (error) {
      //const errorMessage = error.response?.data?.message || error.message;
      const errorResponse = error.response?.data;
      if (passwordAuth) {
        dispatch({
          type: AUTH_ACTION_TYPES.PASSWORD_AUTH_FAIL,
          // payload: { message: errorMessage },
          payload: { error: errorResponse }, // Now passing the entire response
        });
      } else {
        dispatch({
          type: AUTH_ACTION_TYPES.LOGIN_FAIL,
          // payload: { message: errorMessage },
          payload: { error: errorResponse }, // Now passing the entire response
        });
      }

      // Clear storage on error
      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        delete axios.defaults.headers.common["Authorization"];
      }

      throw errorResponse;
    }
  };

export const loginGoogleUser = (result) => async (dispatch) => {
  dispatch({
    type: AUTH_ACTION_TYPES.LOGIN_SUCCESS,
    payload: result,
  });

  // Store tokens securely
  if (typeof window !== "undefined") {
    localStorage.setItem("accessToken", result.data.authorization.access_token);
    localStorage.setItem(
      "refreshToken",
      result.data.authorization.refresh_token
    );
    axios.defaults.headers.common[
      "Authorization"
    ] = `Bearer ${result.data.authorization.access_token}`;
  }

  return {
    user: {
      id: result.data.user_id,
      name: result.data.name,
      email: result.data.email,
      roles: result.data.roles,
      avatar: result.data.avatar,
    },
    accessToken: result.data.authorization.access_token,
  };
};

export const logoutUser = () => (dispatch) => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    delete axios.defaults.headers.common["Authorization"];
  }
  dispatch({ type: AUTH_ACTION_TYPES.LOGOUT });
};

export const refreshAccessToken = (payload) => async (dispatch) => {
  try {
    const response = await axios.post(
      "https://driplynkapi.coderigi.co/v1" + "/auth/refresh",
      { refresh_token: payload.refreshToken }
    );

    if (!response.data.status) {
      throw new Error("Refresh token failed");
    }

    const newAccessToken = response.data.data.authorization.access_token;

    // Update Redux state and localStorage
    dispatch({
      type: AUTH_ACTION_TYPES.LOGIN_SUCCESS,
      payload: response.data,
    });

    localStorage.setItem("accessToken", newAccessToken);
    axios.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;

    return { accessToken: newAccessToken };
  } catch (error) {
    dispatch({ type: AUTH_ACTION_TYPES.LOGOUT });
    throw error;
  }
};
