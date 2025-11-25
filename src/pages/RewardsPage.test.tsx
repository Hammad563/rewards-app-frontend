import { describe, it, expect, beforeEach, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RewardsPage from "./RewardsPage";
import { renderWithProviders } from "../test/testUtils";
import { store } from "../redux/store";
import { AUTH_LOAD_SESSION } from "../redux/constants/authConstants";

describe("RewardsPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    store.dispatch({
      type: AUTH_LOAD_SESSION,
      payload: {
        user: { id: 1, email: "test@test.com", name: "Test", points_balance: 5000 },
        token: "token",
      },
    });
  });

  it("loads and displays rewards", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 1, name: "Reward A", points_cost: 1000, stock: 5, status: "active" },
      ],
    } as any);

    renderWithProviders(<RewardsPage />);

    expect(screen.getByText(/Loading rewards/i)).toBeInTheDocument();

    expect(await screen.findByText("Reward A")).toBeInTheDocument();
    expect(screen.getByText(/1000/)).toBeInTheDocument();
  });

  it("redeems a reward and removes it from the list", async () => {
    vi.spyOn(global, "fetch")
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          { id: 1, name: "Reward A", points_cost: 1000, stock: 5, status: "active" },
        ],
      } as any)

      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 99,
          points_cost: 1000,
          status: "completed",
          created_at: new Date().toISOString(),
          reward: { id: 1, name: "Reward A" },
          user: { id: 1, email: "test@test.com", name: "Test", points_balance: 4000 },
        }),
      } as any);

    renderWithProviders(<RewardsPage />);

    await screen.findByText("Reward A");

    const btn = screen.getByRole("button", { name: /Redeem/i });
    await userEvent.click(btn);

    await waitFor(() => {
      expect(screen.queryByText("Reward A")).not.toBeInTheDocument();
    });
  });

  it("shows inline error when redemption fails and keeps list visible", async () => {
  vi.spyOn(global, "fetch")
    // GET /rewards
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 1, name: "Reward A", points_cost: 1000, stock: 5, status: "active" },
      ],
    } as any)
    // POST /redemptions -> force server error
    .mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: "User does not have enough points" }),
    } as any);

  renderWithProviders(<RewardsPage />);

  await screen.findByText("Reward A");

  const btn = screen.getByRole("button", { name: /Redeem/i });
  expect(btn).not.toBeDisabled();

  await userEvent.click(btn);

  expect(
    await screen.findByText(/does not have enough points/i)
  ).toBeInTheDocument();

  // rewards still visible
  expect(screen.getByText("Reward A")).toBeInTheDocument();
});
});
