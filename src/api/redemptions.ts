import { apiRequest } from "./client";

export type Redemption = {
  id: number;
  status: string;
  points_cost: number;
  created_at: string;
  reward: {
    id: number;
    name: string;
    description?: string | null;
  }
};

export function fetchMyRedemptions(token: string) {
  return apiRequest<Redemption[]>("/redemptions", 'GET', token);
}

export function createRedemption(token: string, rewardId: number) {
  return apiRequest<{redemption: Redemption; user: any}>(
    "/redemptions",
    "POST",
    token,
    { reward_id: rewardId }
  )
}