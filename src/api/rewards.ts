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
  };
  user: {
    id: number;
    email: string;
    name: string;
    points_balance: number;
  };
};

export function fetchRewards(token: string) {
  return apiRequest<Reward[]>("/rewards", "GET", token);
}