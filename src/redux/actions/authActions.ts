import type { ThunkAction } from "redux-thunk";
import type { AnyAction } from "redux";
import type { RootState } from "../store";
import type { User } from "../reducers/authReducer";

import {
 AUTH_LOGIN_REQUEST,
  AUTH_LOGIN_SUCCESS,
  AUTH_LOGIN_FAILURE,
  AUTH_REGISTER_REQUEST,
  AUTH_REGISTER_SUCCESS,
  AUTH_REGISTER_FAILURE,
  AUTH_LOGOUT,
  AUTH_LOAD_SESSION,
} from "../constants/authConstants";


const API_BASE = "http://localhost:3001/api/v1";

type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, AnyAction>;

export function saveSession(user: User, token: string) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export const loadSession = (): AppThunk => (dispatch) => {
  const token = localStorage.getItem("token");
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) as User : null;

  dispatch({
    type: AUTH_LOAD_SESSION,
    payload: { user, token },
  })
}

export const login = (email: string, password: string): AppThunk => async (dispatch) => {
  dispatch({ type: AUTH_LOGIN_REQUEST });

  try{
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    const data = await res.json();

    if(!res.ok){
      throw new Error(data.message || "Login failed");
    }

    saveSession(data.user, data.token)
    dispatch({
      type: AUTH_LOGIN_SUCCESS,
      payload: { user: data.user, token: data.token },
    })
  } catch (err: any) {
    dispatch({
      type: AUTH_LOGIN_FAILURE,
      payload: err.message || "Login failed",
    })
  }
}

export const register =
  (name: string, email: string, password: string, passwordConfirmation: string): AppThunk =>
  async (dispatch) => {
    dispatch({ type: AUTH_REGISTER_REQUEST });

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user:{
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
          }
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg =
          data?.errors?.join(", ") ||
          data?.error ||
          "Signup failed";
        throw new Error(msg);
      }

      saveSession(data.user, data.token);

      dispatch({
        type: AUTH_REGISTER_SUCCESS,
        payload: { user: data.user, token: data.token },
      });
    } catch (err: any) {
      dispatch({
        type: AUTH_REGISTER_FAILURE,
        payload: err.message || "Signup failed",
      });
    }
  };

  export const logout = (): AppThunk => (dispatch) => {
    clearSession();
    dispatch({ type: AUTH_LOGOUT });
  }

