import { createStore, combineReducers, applyMiddleware, compose } from "redux";
import { thunk } from "redux-thunk";
import authReducer from "./reducers/authReducer";
import redemptionsReducer from "./reducers/redemptionsReducer";
import rewardsReducer from "./reducers/rewardsReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  redemptions: redemptionsReducer,
  rewards: rewardsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
  }
}

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);