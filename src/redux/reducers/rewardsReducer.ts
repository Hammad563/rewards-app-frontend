import type { Reward } from "../../api/rewards";
import {
  REWARDS_INDEX_REQUEST,
  REWARDS_INDEX_SUCCESS,
  REWARDS_INDEX_FAILURE,
  REWARD_REDEEM_REQUEST,
  REWARD_REDEEM_SUCCESS,
  REWARD_REDEEM_FAILURE,
} from "../constants/rewardConstants";

export interface RewardsState {
  loading: boolean;
  items: Reward[];
  error: string | null;
  redeemError: string | null;
  redeemingRewardId: number | null;
}

const initialState: RewardsState = {
  loading: false,
  items: [],
  error: null,
  redeemError: null,
  redeemingRewardId: null,
};

type RewardsAction =
  | { type: typeof REWARDS_INDEX_REQUEST }
  | { type: typeof REWARDS_INDEX_SUCCESS; payload: Reward[] }
  | { type: typeof REWARDS_INDEX_FAILURE; payload: string }
  | { type: typeof REWARD_REDEEM_REQUEST; payload: number }
  | { type: typeof REWARD_REDEEM_SUCCESS; payload: number }
  | { type: typeof REWARD_REDEEM_FAILURE; payload: string };

export default function rewardsReducer(
  state: RewardsState = initialState,
  action: RewardsAction
): RewardsState {
  switch (action.type) {
    case REWARDS_INDEX_REQUEST:
      return { ...state, loading: true, error: null, redeemError: null };

    case REWARDS_INDEX_SUCCESS:
      return { ...state, loading: false, items: action.payload, redeemError: null };

    case REWARDS_INDEX_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case REWARD_REDEEM_REQUEST:
      return { ...state, redeemingRewardId: action.payload, error: null };

    case REWARD_REDEEM_SUCCESS:
      return {
        ...state,
        redeemingRewardId: null,
        items: state.items.filter(r => r.id !== action.payload),
        redeemError: null
      };

    case REWARD_REDEEM_FAILURE:
      return { ...state, redeemingRewardId: null, redeemError: action.payload };

    default:
      return state;
  }
}
