import { describe, it, expect, beforeEach, vi } from "vitest";
import { screen } from "@testing-library/react";
import DashboardPage from "./DashboardPage";
import { renderWithProviders } from "../test/testUtils";
import { store } from "../redux/store";
import { AUTH_LOAD_SESSION } from "../redux/constants/authConstants";

describe("DashboardPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    store.dispatch({
      type: AUTH_LOAD_SESSION,
      payload: {
        user: {
          id: 1,
          email: "test@test.com",
          name: "Test User",
          points_balance: 5000,
        },
        token: "token",
      },
    });
  });

  it("shows points balance and recent redemptions", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => [
        {
          id: 10,
          points_cost: 300,
          status: "completed",
          created_at: new Date().toISOString(),
          reward: { id: 1, name: "Coffee Reward" },
        },
        {
          id: 11,
          points_cost: 500,
          status: "completed",
          created_at: new Date().toISOString(),
          reward: { id: 2, name: "Movie Reward" },
        },
      ],
    } as any);

    renderWithProviders(<DashboardPage />, { route: "/dashboard" });

    expect(await screen.findByText(/Points balance/i)).toBeInTheDocument();
    expect(screen.getByText("5000")).toBeInTheDocument();

    expect(await screen.findByText("Coffee Reward")).toBeInTheDocument();
    expect(screen.getByText("Movie Reward")).toBeInTheDocument();
  });

  it("shows empty state when user has no redemptions", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    } as any);

    renderWithProviders(<DashboardPage />, { route: "/dashboard" });

    expect(await screen.findByText(/Points Balance/i)).toBeInTheDocument();

    expect(
      await screen.findByText(/no redemptions yet/i)
    ).toBeInTheDocument();
  });

  it("shows error alert if redemptions fail to load", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: "Failed to load redemptions" }),
    } as any);

    renderWithProviders(<DashboardPage />, { route: "/dashboard" });

    expect(
      await screen.findByText(/Failed to load redemptions/i)
    ).toBeInTheDocument();
  });
});
