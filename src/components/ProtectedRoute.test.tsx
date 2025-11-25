import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import ProtectedRoute from "./ProtectedRoute";
import { renderWithProviders } from "../test/testUtils";
import { store } from "../redux/store";
import { AUTH_LOAD_SESSION } from "../redux/constants/authConstants";

describe("ProtectedRoute", () => {
  it("redirects to / when not authenticated", () => {
    renderWithProviders(
      <ProtectedRoute>
        <div>Secret</div>
      </ProtectedRoute>,
      { route: "/dashboard" }
    );

    expect(screen.queryByText("Secret")).not.toBeInTheDocument();
  });

  it("renders children when authenticated", () => {
    store.dispatch({
      type: AUTH_LOAD_SESSION,
      payload: {
        user: { id: 1, email: "a@b.com", name: "A", points_balance: 1000 },
        token: "fake-token",
      },
    });

    renderWithProviders(
      <ProtectedRoute>
        <div>Secret</div>
      </ProtectedRoute>,
      { route: "/dashboard" }
    );

    expect(screen.getByText("Secret")).toBeInTheDocument();
  });
});
