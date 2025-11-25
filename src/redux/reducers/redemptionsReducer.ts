import {
  REDEMPTIONS_INDEX_REQUEST,
  REDEMPTIONS_INDEX_SUCCESS,
  REDEMPTIONS_INDEX_FAILURE,
} from "../constants/redemptionConstants";
import type { Redemption } from "../../api/redemptions";

export interface RedemptionsState {
  loading: boolean;
  items: Redemption[];
  error: string | null;
}

const initialState: RedemptionsState = {
  loading: false,
  items: [],
  error: null,
};

type RedemptionsAction =
  | { type: typeof REDEMPTIONS_INDEX_REQUEST }
  | { type: typeof REDEMPTIONS_INDEX_SUCCESS; payload: Redemption[] }
  | { type: typeof REDEMPTIONS_INDEX_FAILURE; payload: string };

export default function redemptionsReducer(
  state: RedemptionsState = initialState,
  action: RedemptionsAction
): RedemptionsState {
  switch (action.type) {
    case REDEMPTIONS_INDEX_REQUEST:
      return { ...state, loading: true, error: null };

    case REDEMPTIONS_INDEX_SUCCESS:
      return { ...state, loading: false, items: action.payload, error: null };

    case REDEMPTIONS_INDEX_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
