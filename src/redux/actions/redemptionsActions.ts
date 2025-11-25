import type { ThunkAction } from "redux-thunk";
import type { AnyAction } from "redux";
import type { RootState } from "../store";

import {
  REDEMPTIONS_INDEX_REQUEST,
  REDEMPTIONS_INDEX_SUCCESS,
  REDEMPTIONS_INDEX_FAILURE,
} from "../constants/redemptionConstants";

import { fetchMyRedemptions } from "../../api/redemptions";

type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  AnyAction
>;

export const fetchRedemptions = (): AppThunk => async (dispatch, getState) => {
  dispatch({ type: REDEMPTIONS_INDEX_REQUEST });
  try {
    const token = getState().auth.token;

    if (!token) {
      throw new Error("Not authenticated");
    }

    const redemptions = await fetchMyRedemptions(token);

    dispatch({
      type: REDEMPTIONS_INDEX_SUCCESS,
      payload: redemptions,
    });
  } catch (err: any) {
    dispatch({
      type: REDEMPTIONS_INDEX_FAILURE,
      payload: err.message || "Failed to load redemptions",
    });
  }
};
