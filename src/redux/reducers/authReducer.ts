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


export interface User {
  id: number,
  email: string,
  name: string,
  points_balance: number;
}

export interface AuthState {
  loading: boolean,
  user: User | null,
  token: string | null,
  error: string | null,
  hydrated: boolean
}

const initialState: AuthState = {
  loading: false,
  user: null,
  token: null,
  error: null,
  hydrated: false
}

type AuthAction = 
  | { type: typeof AUTH_LOGIN_REQUEST }
  | { type: typeof AUTH_LOGIN_SUCCESS; payload: { user: User; token: string } }
  | { type: typeof AUTH_LOGIN_FAILURE; payload: string }
  | { type: typeof AUTH_REGISTER_REQUEST }
  | { type: typeof AUTH_REGISTER_SUCCESS; payload: { user: User; token: string } }
  | { type: typeof AUTH_REGISTER_FAILURE; payload: string }
  | { type: typeof AUTH_LOGOUT }
  | { type: typeof AUTH_LOAD_SESSION; payload: { user: User | null; token: string | null } };

export default function authReducer(state: AuthState = initialState, action: AuthAction): AuthState {
  switch (action.type){
    case AUTH_LOGIN_REQUEST:
    case AUTH_REGISTER_REQUEST:
      return { ...state, loading: true, error: null};
    case AUTH_LOGIN_SUCCESS:
    case AUTH_REGISTER_SUCCESS:
      return { ...state, loading: false, user: action.payload.user, token: action.payload.token, error: null, hydrated: true};
    case AUTH_LOGIN_FAILURE:
    case AUTH_REGISTER_FAILURE:
      return { ...state, loading: false, error: action.payload};
    case AUTH_LOAD_SESSION:
      return { ...state, user: action.payload.user, token: action.payload.token, hydrated: true };
    case AUTH_LOGOUT:
      return { ...initialState }
    default:
      return state;
  }
}