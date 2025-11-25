import type { ThunkAction } from "redux-thunk";
import type { AnyAction } from "redux";
import type { RootState } from "../store";
import { fetchRewards } from "../../api/rewards";
import { createRedemption } from "../../api/redemptions";
import { saveSession } from "./authActions";

import {
  REWARDS_INDEX_REQUEST,
  REWARDS_INDEX_SUCCESS,
  REWARDS_INDEX_FAILURE,
  REWARD_REDEEM_REQUEST,
  REWARD_REDEEM_SUCCESS,
  REWARD_REDEEM_FAILURE,
} from "../constants/rewardConstants";

import { REDEMPTION_CREATE_SUCCESS } from "../constants/redemptionConstants";

import { AUTH_LOAD_SESSION } from "../constants/authConstants";

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  AnyAction
>;

export const loadRewards = (): AppThunk => async (dispatch, getState) => {
  dispatch({ type: REWARDS_INDEX_REQUEST });

  try {
    const token = getState().auth.token;
    if (!token) throw new Error("Not authenticated");

    const data = await fetchRewards(token);
    dispatch({ type: REWARDS_INDEX_SUCCESS, payload: data });
  } catch (err: any) {
    dispatch({
      type: REWARDS_INDEX_FAILURE,
      payload: err.message || "Failed to load rewards",
    });
  }
};

export const redeemReward =
  (rewardId: number): AppThunk =>
  async (dispatch, getState) => {
    dispatch({ type: REWARD_REDEEM_REQUEST, payload: rewardId });

    try {
      const token = getState().auth.token;
      if (!token) throw new Error("Not authenticated");

      const redemption = await createRedemption(token, rewardId);
      dispatch({
        type: REWARD_REDEEM_SUCCESS,
        payload: rewardId,
      });

      dispatch({
        type: REDEMPTION_CREATE_SUCCESS,
        payload: redemption,
      });
      saveSession(redemption.user, token);

      dispatch({
        type: AUTH_LOAD_SESSION,
        payload: { user: redemption.user, token },
      });
    } catch (err: any) {
      dispatch({
        type: REWARD_REDEEM_FAILURE,
        payload: err.message || "Redemption failed",
      });
    }
  };
