// src/redux/reducers/authReducer.js
export const AUTH_ACTION_TYPES = {
  LOGIN_REQUEST: "AUTH/LOGIN_REQUEST",
  LOGIN_SUCCESS: "AUTH/LOGIN_SUCCESS",
  LOGIN_FAIL: "AUTH/LOGIN_FAIL",
  PASSWORD_AUTH_FAIL: "AUTH/PASSWORD_AUTH_FAIL",
  LOGOUT: "AUTH/LOGOUT",
};

const initialState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case AUTH_ACTION_TYPES.LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case AUTH_ACTION_TYPES.LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        user: {
          id: action.payload.data.user_id,
          name: action.payload.data.name,
          email: action.payload.data.email,
          roles: action.payload.data.roles,
          avatar: action.payload.data.avatar,
          createdAt: action.payload.data.created_at,
        },
        accessToken: action.payload.data.authorization.access_token,
        refreshToken: action.payload.data.authorization.refresh_token,
        isAuthenticated: true,
      };

    case AUTH_ACTION_TYPES.LOGIN_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload.error || "Login failed",
        isAuthenticated: false,
      };

    case AUTH_ACTION_TYPES.PASSWORD_AUTH_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload.error || "Password authentication failed",
      };

    case AUTH_ACTION_TYPES.LOGOUT:
      return initialState;

    default:
      return state;
  }
};
